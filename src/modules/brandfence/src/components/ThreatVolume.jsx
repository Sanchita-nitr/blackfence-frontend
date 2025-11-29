// src/components/ThreatVolumePanel.jsx  (or ThreatVolume.jsx – same file)
import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import PeriodFilter from "../../../../core/components/TimelineFilter";
import InfoTooltip from "../../../../core/components/InfoTip";
import { ChevronDown } from "lucide-react";
import { trendOverTimeApi } from "../../../../Store/Brandfence/API/DashboardSlice.jsx";
import { useDispatch } from "react-redux";

const ThreatVolumePanel = () => {
  const [leftFilter, setLeftFilter] = useState("3months");
  const [trendData, setTrendData] = useState([]);
  const [loadingTrend, setLoadingTrend] = useState(false);
  const [errorTrend, setErrorTrend] = useState(null);
  const [apiStartDate, setApiStartDate] = useState(null);

  const [selected, setSelected] = useState({
    total: true,
    critical: true,
    high: true,
    medium: true,
    low: true,
  });
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const dispatch = useDispatch();

  /* ---------- Helpers ---------- */
  const formatDate = (date) =>
    date.toLocaleDateString("en-US", { month: "short", day: "numeric" });

  const getDateRange = (filter) => {
    const end = new Date();
    const start = new Date();
    if (filter === "7days") start.setDate(end.getDate() - 6);
    else if (filter === "3months") {
      start.setMonth(end.getMonth() - 3);
      start.setDate(1);
    } else if (filter === "12months") {
      start.setFullYear(end.getFullYear() - 1);
      start.setMonth(end.getMonth());
    }
    return `${formatDate(start)}–${formatDate(end)}`;
  };

  const formatRequestDate = (date) => {
    const pad = (n) => n.toString().padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
      date.getHours()
    )}:${pad(date.getMinutes())}:${pad(date.getSeconds())}.000Z`;
  };

  const getPayload = (filter) => {
    const end = new Date();
    const start = new Date();
    if (filter === "7days") start.setDate(end.getDate() - 7);
    else if (filter === "3months") start.setMonth(end.getMonth() - 3);
    else if (filter === "12months") start.setFullYear(end.getFullYear() - 1);

    return {
      severities: ["CRITICAL", "HIGH", "MEDIUM", "LOW"],
      period: filter,
      start_date: formatRequestDate(start),
      end_date: formatRequestDate(end),
    };
  };

  const getDisplayText = (filter) =>
    ({ "7days": "7 days", "3months": "3 Months", "12months": "12 Months" }[filter] || "3 Months");

  /* ---------- 3 Months: Real Week Labels ---------- */
  const weekLabelsMap = useMemo(() => {
    if (leftFilter !== "3months" || !apiStartDate) return {};

    const today = new Date();
    today.setHours(23, 59, 59, 999);

    const map = {};
    let current = new Date(apiStartDate);
    current.setHours(0, 0, 0, 0);
    let weekNum = 1;

    while (current <= today && weekNum <= 13) {
      const weekStart = new Date(current);
      const weekEnd = new Date(current);
      weekEnd.setDate(weekStart.getDate() + 6);
      if (weekEnd > today) weekEnd.setTime(today.getTime());

      const sMonth = weekStart.toLocaleDateString("en-US", { month: "short" });
      const eMonth = weekEnd.toLocaleDateString("en-US", { month: "short" });
      const label =
        sMonth === eMonth
          ? `${sMonth} ${weekStart.getDate()}–${weekEnd.getDate()}`
          : `${sMonth} ${weekStart.getDate()}–${eMonth} ${weekEnd.getDate()}`;

      map[`Week ${weekNum}`] = label;

      current.setDate(current.getDate() + 7);
      weekNum++;
    }
    return map;
  }, [leftFilter, apiStartDate]);

  /* ---------- 7 Days: Last Label = "Today" ---------- */
  const dayLabelsMap = useMemo(() => {
    if (leftFilter !== "7days" || trendData.length === 0) return {};

    const today = new Date();
    const todayWeekday = today.toLocaleDateString("en-US", { weekday: "short" });
    const map = {};

    trendData.forEach((item) => {
      const dayKey = item.month;
      map[dayKey] = dayKey === todayWeekday ? "Today" : dayKey;
    });

    return map;
  }, [leftFilter, trendData]);

  /* ---------- 12 Months: Fixed Order Dec → Nov ---------- */
  const twelveMonthOrder = [
    "Dec", "Jan", "Feb", "Mar", "Apr", "May",
    "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"
  ];

  /* ---------- X-Axis Formatter ---------- */
  const xAxisTickFormatter = useMemo(() => {
    if (leftFilter === "7days") return (label) => dayLabelsMap[label] || label;
    if (leftFilter === "3months") return (label) => weekLabelsMap[label] || label;
    if (leftFilter === "12months") return (label) => label;
    return (v) => v;
  }, [leftFilter, weekLabelsMap, dayLabelsMap]);

  const formatYAxis = (value) =>
    value >= 1_000_000
      ? `${(value / 1_000_000).toFixed(1)}M`
      : value >= 1_000
      ? `${Math.round(value / 1_000)}k`
      : value;

  /* ---------- Custom Tooltip ---------- */
  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload || payload.length === 0) return null;

    const legendOrder = [
      { key: "total", label: "Total", color: "#60a5fa" },
      { key: "critical", label: "Critical", color: "#f87171" },
      { key: "high", label: "High", color: "#fbbf24" },
      { key: "medium", label: "Medium", color: "#a3e635" },
      { key: "low", label: "Low", color: "#34d399" },
    ].filter((item) => selected[item.key]);

    const values = legendOrder
      .map((item) => ({
        ...item,
        value: payload.find((p) => p.dataKey === item.key)?.value || 0,
      }))
      .sort((a, b) => b.value - a.value);

    const displayLabel =
      leftFilter === "7days"
        ? dayLabelsMap[label] || label
        : leftFilter === "3months"
        ? weekLabelsMap[label] || label
        : label;

    return (
      <div className="bg-white p-3 rounded-md border border-gray-200 shadow-sm text-xs">
        <p className="font-medium text-gray-900 mb-1">{displayLabel}</p>
        {values.map(({ label, value, color }) => (
          <div key={label} className="flex items-center gap-2 mt-1">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
            <span className="text-gray-700">{label}:</span>
            <span className="font-medium">{formatYAxis(value)}</span>
          </div>
        ))}
      </div>
    );
  };

  /* ---------- Fetch Data ---------- */
  useEffect(() => {
    const fetchTrendData = async () => {
      setLoadingTrend(true);
      setErrorTrend(null);
      try {
        const payload = getPayload(leftFilter);
        const res = await dispatch(trendOverTimeApi(payload)).unwrap();

        const data = res?.data?.data ?? res?.data ?? res;
        if (!data?.trend_counts) throw new Error("Invalid API response");

        if (leftFilter === "3months") {
          const start = data.filters_applied?.start_date || payload.start_date;
          setApiStartDate(new Date(start));
        }

        const rawTrend = data.trend_counts || {};
        const totalCount = data.total_count || 0;
        const sevCounts = data.severity_counts || {};
        const isEmpty = Object.keys(sevCounts).length === 0;

        const proportions = {};
        if (!isEmpty && totalCount > 0) {
          let sum = 0;
          Object.entries(sevCounts).forEach(([k, v]) => {
            proportions[k.toUpperCase()] = v;
            sum += v;
          });
          const scale = sum > 0 ? totalCount / sum : 1;
          Object.keys(proportions).forEach((k) => (proportions[k] *= scale));
        }

        let chartData = [];

        if (leftFilter === "12months") {
          chartData = twelveMonthOrder.map((month) => {
            const total = rawTrend[month] || 0;
            const point = { month, total };
            if (isEmpty || totalCount === 0) {
              point.critical = point.high = point.medium = point.low = 0;
            } else {
              const ratio = total / totalCount;
              point.critical = Math.round((proportions.CRITICAL || 0) * ratio) || 0;
              point.high = Math.round((proportions.HIGH || 0) * ratio) || 0;
              point.medium = Math.round((proportions.MEDIUM || 0) * ratio) || 0;
              point.low = Math.round((proportions.LOW || 0) * ratio) || 0;
            }
            return point;
          });
        } else {
          chartData = Object.entries(rawTrend).map(([label, total]) => {
            const point = { month: label, total };
            if (isEmpty || totalCount === 0) {
              point.critical = point.high = point.medium = point.low = 0;
            } else {
              const ratio = total / totalCount;
              point.critical = Math.round((proportions.CRITICAL || 0) * ratio) || 0;
              point.high = Math.round((proportions.HIGH || 0) * ratio) || 0;
              point.medium = Math.round((proportions.MEDIUM || 0) * ratio) || 0;
              point.low = Math.round((proportions.LOW || 0) * ratio) || 0;
            }
            return point;
          });

          if (leftFilter === "7days") {
            const order = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
            chartData.sort((a, b) => order.indexOf(a.month) - order.indexOf(b.month));
          } else if (leftFilter === "3months") {
            chartData.sort((a, b) => {
              const aNum = parseInt(a.month.match(/Week (\d+)/)?.[1] || "0");
              const bNum = parseInt(b.month.match(/Week (\d+)/)?.[1] || "0");
              return aNum - bNum;
            });
          }
        }

        setTrendData(chartData);
      } catch (err) {
        setErrorTrend(err?.message || "Failed to load data");
        setTrendData([]);
      } finally {
        setLoadingTrend(false);
      }
    };

    fetchTrendData();
  }, [leftFilter, dispatch]);

  /* ---------- Legend ---------- */
  const renderLegend = () => {
    const items = [
      { key: "total", label: "Total", color: "#60a5fa" },
      { key: "critical", label: "Critical", color: "#f87171" },
      { key: "high", label: "High", color: "#fbbf24" },
      { key: "medium", label: "Medium", color: "#a3e635" },
      { key: "low", label: "Low", color: "#34d399" },
    ].filter((i) => selected[i.key]);

    if (!items.length) return null;

    return (
      <div className="flex items-center gap-6 flex-wrap">
        {items.map((i) => (
          <div key={i.key} className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: i.color }} />
            <span className="text-xs text-gray-700">{i.label}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
      <style jsx>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        .spinner { animation: spin 1s linear infinite; }
      `}</style>

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <h2 className="text-md font-semibold text-gray-900">Threats Volume Over Time</h2>
          <InfoTooltip text="Threat trend over selected period" />
        </div>
        <p className="text-xs text-gray-500">{getDateRange(leftFilter)}</p>

        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="relative w-40" ref={dropdownRef}>
            <button
              onClick={() => setShowDropdown((p) => !p)}
              className="flex items-center justify-between w-full px-4 py-2 text-sm border border-gray-300 rounded-lg bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <span className="text-gray-700">Severity options</span>
              <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${showDropdown ? "rotate-180" : ""}`} />
            </button>

            {showDropdown && (
              <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-50 py-2">
                {["total", "critical", "high", "medium", "low"].map((s) => (
                  <label key={s} className="flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-gray-50">
                    <input
                      type="checkbox"
                      checked={selected[s]}
                      onChange={() => setSelected((p) => ({ ...p, [s]: !p[s] }))}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <span className="text-sm capitalize text-gray-700">
                      {s === "total" ? "Total" : s}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-8 flex-wrap">
            {trendData.length > 0 && renderLegend()}
            <PeriodFilter
              periods={["7 days", "3 Months", "12 Months"]}
              activePeriod={getDisplayText(leftFilter)}
              onPeriodChange={(p) => setLeftFilter({ "7 days": "7days", "3 Months": "3months", "12 Months": "12months" }[p])}
            />
          </div>
        </div>
      </div>

      {errorTrend && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-md mt-4">
          {errorTrend}
        </div>
      )}

      {loadingTrend ? (
        <div className="flex justify-center items-center h-80 mt-6">
          <div className="w-10 h-10 border-4 border-gray-200 border-t-blue-600 rounded-full spinner" />
        </div>
      ) : trendData.length === 0 ? (
        <div className="flex justify-center items-center h-80 text-gray-500 text-sm mt-6">
          No data available
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={330} className="mt-6">
          <LineChart data={trendData} margin={{ top: 10, right: 30, left: 10, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: "#6b7280" }}
              axisLine={{ stroke: "#e5e7eb" }}
              tickLine={false}
              interval={leftFilter === "12months" ? 0 : "preserveStartEnd"}
              tickFormatter={xAxisTickFormatter}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#6b7280" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={formatYAxis}
            />
            <Tooltip content={<CustomTooltip />} />

            {/* ALL LINES ARE DASHED */}
            {selected.total && (
              <Line
                type="monotone"
                dataKey="total"
                stroke="#60a5fa"
                strokeWidth={2}
                dot={false}
                strokeDasharray="8 4"
              />
            )}
            {selected.critical && (
              <Line
                type="monotone"
                dataKey="critical"
                stroke="#f87171"
                strokeWidth={2}
                dot={false}
                strokeDasharray="8 4"
              />
            )}
            {selected.high && (
              <Line
                type="monotone"
                dataKey="high"
                stroke="#fbbf24"
                strokeWidth={2}
                dot={false}
                strokeDasharray="8 4"
              />
            )}
            {selected.medium && (
              <Line
                type="monotone"
                dataKey="medium"
                stroke="#a3e635"
                strokeWidth={2}
                dot={false}
                strokeDasharray="8 4"
              />
            )}
            {selected.low && (
              <Line
                type="monotone"
                dataKey="low"
                stroke="#34d399"
                strokeWidth={2}
                dot={false}
                strokeDasharray="8 4"
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default ThreatVolumePanel;