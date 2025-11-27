/*  TrendOverTime.jsx - Updated to use separate PeriodFilter component with timeline  */
import React, { useState, useEffect, useRef } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChevronDown } from "lucide-react";
import InfoTooltip from "../../../../core/components/InfoTip";
import PeriodFilter from "../../../../core/components/TimelineFilter";
import { useDispatch } from "react-redux";
import { trendOverTimeApi } from "../../../../Store/Breachfence/BreachDashboardSlice";

/* ---------- Main Component ---------- */
const TrendOverTime = ({ onError }) => {
  const dropdownRef = useRef(null);

  const [timeRange, setTimeRange] = useState("3 Months");
  const [showDropdown, setShowDropdown] = useState(false);
  const [selected, setSelected] = useState({
    total: true,
    critical: true,
    high: true,
    low: true,
  });

  const [chartData, setChartData] = useState([]);
  const [availableSeverities, setAvailableSeverities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [timelineLabel, setTimelineLabel] = useState("");
  const dispatch = useDispatch();

  /* ---------- Line config: Total = Green Dashed ---------- */
  const lineConfig = {
    TOTAL: { color: "#10b981", label: "Total", dash: "5 5" },
    CRITICAL: { color: "#ef4444", label: "Critical", dash: "5 5" },
    HIGH: { color: "#f97316", label: "High", dash: "5 5" },
    LOW: { color: "#3b82f6", label: "Low", dash: "5 5" },
  };

  const toggle = (key) => {
    setSelected((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  /* ---------- Close dropdown on outside click ---------- */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showDropdown]);

  /* ---------- Format date for request ---------- */
  const formatRequestDate = (date) => {
    const pad = (n) => n.toString().padStart(2, "0");
    const ms = date.getMilliseconds().toString().padStart(3, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
      date.getDate()
    )}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
      date.getSeconds()
    )}.${ms}Z`;
  };

  /* ---------- Get Timeline Label ---------- */
  const getTimelineLabel = (start, end) => {
    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    if (timeRange === "7 days") {
      // For 7 days, show date range like "Nov 11 - Nov 18"
      return `${monthNames[start.getMonth()]} ${start.getDate()} - ${
        monthNames[end.getMonth()]
      } ${end.getDate()}`;
    } else if (timeRange === "3 Months" || timeRange === "12 Months") {
      // For months, show month range like "Aug - Oct"
      return `${monthNames[start.getMonth()]} - ${monthNames[end.getMonth()]}`;
    }
    return "";
  };

  /* ---------- Payload ---------- */
  const getPayload = () => {
    const selectedSeverities = Object.entries(selected)
      .filter(([k, v]) => v && k !== "total")
      .map(([k]) => k.toUpperCase());

    const end = new Date();
    const start = new Date();

    let period = "";
    if (timeRange === "7 days") {
      period = "7days";
      start.setDate(end.getDate() - 7);
    } else if (timeRange === "3 Months") {
      period = "3months";
      start.setMonth(end.getMonth() - 3);
    } else if (timeRange === "12 Months") {
      period = "12months";
      start.setFullYear(end.getFullYear() - 1);
    }

    return {
      severities: selectedSeverities.length > 0 ? selectedSeverities : [],
      period,
      start_date: formatRequestDate(start),
      end_date: formatRequestDate(end),
      startObj: start,
      endObj: end,
    };
  };

  /* ---------- API Call & Data Mapping ---------- */
  useEffect(() => {
    let cancelled = false;

    const fetchTrend = async () => {
      try {
        setLoading(true);
        setError(null);

        const payload = getPayload();
        console.log("Request:", payload);

        // Set timeline label
        setTimelineLabel(getTimelineLabel(payload.startObj, payload.endObj));

        // call thunk
        const resp = await dispatch(trendOverTimeApi(payload)).unwrap();

        const data = resp?.data ?? resp;
        const res = data?.data;
        if (!res?.trend_counts) throw new Error("Invalid response");

        const sevCounts = res.severity_counts || {};
        const totalCount = res.total_count || 0;

        const isSeverityCountsEmpty = Object.keys(sevCounts).length === 0;
        const proportions = {};

        if (isSeverityCountsEmpty) {
          ["CRITICAL", "HIGH", "LOW"].forEach((sev) => {
            proportions[sev] = 0;
          });
        } else {
          let sumSev = 0;
          Object.entries(sevCounts).forEach(([sev, cnt]) => {
            const key = sev.toUpperCase();
            proportions[key] = cnt;
            sumSev += cnt;
          });
          const scale = sumSev > 0 ? totalCount / sumSev : 1;
          Object.keys(proportions).forEach((key) => {
            proportions[key] = proportions[key] * scale;
          });
        }

        const rows = Object.entries(res.trend_counts).map(([label, total]) => {
          let displayLabel = label;

          // week → month-range label
          if (
            (timeRange === "3 Months" || timeRange === "12 Months") &&
            label.startsWith("Week")
          ) {
            const weekNum = parseInt(label.split(" ")[1]) - 1;
            const startDate = new Date(payload.startObj);
            startDate.setDate(startDate.getDate() + weekNum * 7);

            const monthNames = [
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
              "Oct",
              "Nov",
              "Dec",
            ];
            const month = monthNames[startDate.getMonth()];
            const startDay = startDate.getDate();
            const endDay = Math.min(
              startDay + 6,
              new Date(
                startDate.getFullYear(),
                startDate.getMonth() + 1,
                0
              ).getDate()
            );

            displayLabel = `${month} ${startDay}-${endDay}`;
          }

          const point = { date: displayLabel, originalLabel: label };
          point.TOTAL = total;

          Object.keys(lineConfig).forEach((key) => {
            if (key !== "TOTAL") {
              if (isSeverityCountsEmpty) {
                point[key] = 0;
              } else {
                point[key] =
                  totalCount > 0
                    ? Math.round((proportions[key] || 0) * (total / totalCount))
                    : 0;
              }
            }
          });

          return point;
        });

        // sort rows
        if (timeRange === "3 Months" || timeRange === "12 Months") {
          rows.sort((a, b) => {
            const weekA = parseInt(a.originalLabel.split(" ")[1]);
            const weekB = parseInt(b.originalLabel.split(" ")[1]);
            return weekA - weekB;
          });
        } else if (timeRange === "7 days") {
          const dayOrder = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
          rows.sort(
            (a, b) => dayOrder.indexOf(a.date) - dayOrder.indexOf(b.date)
          );
        }

        // ensure dropdown options
        setAvailableSeverities(["TOTAL", "CRITICAL", "HIGH", "LOW"]);

        if (!cancelled) {
          setChartData(rows);
        }
      } catch (e) {
        console.error(e);
        if (!cancelled) {
          setError("Failed to load trend data");
          onError?.({
            component: "TrendOverTime",
            message: "Failed to load",
          });
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchTrend();

    return () => {
      cancelled = true;
    };
    // IMPORTANT: keep deps minimal to avoid infinite requests
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeRange, selected]);

  /* ---------- Y-Axis ---------- */
  const formatY = (v) => {
    if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`;
    if (v >= 1_000) return `${Math.round(v / 1_000)}k`;
    return v;
  };

  const getDomainY = () => {
    if (chartData.length === 0) return [0, 100_000];
    const active = Object.keys(selected)
      .filter(
        (k) => selected[k] && availableSeverities.includes(k.toUpperCase())
      )
      .map((k) => k.toUpperCase());

    const values = chartData.flatMap((d) => active.map((k) => d[k] ?? 0));
    const max = Math.max(...values, 0);

    // If all values are 0, set a minimum domain
    if (max === 0) return [0, 10];

    const top = Math.ceil((max * 1.15) / 100_000) * 100_000;
    return [0, top];
  };

  const getTicksY = () => {
    const [, max] = getDomainY();
    const step = max / 5;
    return [0, step, step * 2, step * 3, step * 4, max].map(Math.round);
  };

  /* ---------- Tooltip ---------- */
  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
        <p className="font-semibold text-sm text-gray-800 mb-1">{label}</p>
        {payload
          .sort((a, b) => (b.value ?? 0) - (a.value ?? 0))
          .map((p, i) => (
            <div key={i} className="flex items-center gap-2 text-xs">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: p.color }}
              />
              <span className="text-gray-600">{p.name}:</span>
              <span className="font-medium text-gray-800">{p.value ?? 0}</span>
            </div>
          ))}
      </div>
    );
  };

  /* ---------- Legend: Always show selected items from dropdown ---------- */
  const activeLines = Object.keys(selected)
    .filter((k) => selected[k] && availableSeverities.includes(k.toUpperCase()))
    .map((k) => k.toUpperCase());

  const Legend = () => (
    <div className="flex items-center gap-4">
      {activeLines.map((k) => (
        <div key={k} className="flex items-center gap-1.5">
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: lineConfig[k].color }}
          />
          <span className="text-xs text-gray-600">{lineConfig[k].label}</span>
        </div>
      ))}
    </div>
  );

  /* ---------- Render ---------- */
  return (
    <div className="bg-white rounded-lg shadow p-6">
      {/* Header + Legend + Period */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1">
            <h3 className="text-lg font-semibold text-gray-800">
              Trend Over Time
            </h3>
            <InfoTooltip text="Visualise leak surges and declines over time and correlate them with company events" />
          </div>
          {timelineLabel && (
            <span className="text-sm text-gray-500">{timelineLabel}</span>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Legend />
          <PeriodFilter
            periods={["7 days", "3 Months", "12 Months"]}
            activePeriod={timeRange}
            onPeriodChange={setTimeRange}
          />
        </div>
      </div>

      {/* Stable Severity Dropdown */}
      <div className="relative mb-4" ref={dropdownRef}>
        <button
          onClick={() => setShowDropdown((prev) => !prev)}
          className="flex items-center justify-between w-[12%] px-3 py-2 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <span className="text-gray-700">Severity options</span>
          <ChevronDown
            className={`w-4 h-4 text-gray-500 transition-transform ${
              showDropdown ? "rotate-180" : ""
            }`}
          />
        </button>

        {showDropdown && (
          <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50 py-2">
            {["total", "critical", "high", "low"].map((s) => (
              <label
                key={s}
                className="flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-gray-50"
              >
                <input
                  type="checkbox"
                  checked={selected[s]}
                  onChange={() => toggle(s)}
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

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Chart */}
      <div className="relative h-[28vh]">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75 z-10">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600" />
          </div>
        )}

        {!loading && chartData.length === 0 ? (
          <div className="flex h-full items-center justify-center text-gray-400">
            No data available
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{ top: 5, right: 30, left: 10, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e5e7eb"
                vertical={false}
              />
              <XAxis
                dataKey="date"
                tick={{ fill: "#6b7280", fontSize: 12 }}
                axisLine={{ stroke: "#e5e7eb" }}
                tickLine={false}
                dy={10}
              />
              <YAxis
                tick={{ fill: "#6b7280", fontSize: 12 }}
                axisLine={{ stroke: "#e5e7eb" }}
                tickLine={false}
                tickFormatter={formatY}
                domain={getDomainY()}
                ticks={getTicksY()}
                dx={-10}
              />
              <Tooltip
                content={<CustomTooltip />}
                cursor={{ stroke: "#dbeafe", strokeWidth: 2 }}
              />

              {activeLines.map((k) => (
                <Line
                  key={k}
                  type="monotone"
                  dataKey={k}
                  name={lineConfig[k].label}
                  stroke={lineConfig[k].color}
                  strokeWidth={2}
                  strokeDasharray={lineConfig[k].dash}
                  dot={false}
                  activeDot={{
                    r: 6,
                    stroke: "#fff",
                    strokeWidth: 2,
                    fill: lineConfig[k].color,
                  }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default TrendOverTime;
