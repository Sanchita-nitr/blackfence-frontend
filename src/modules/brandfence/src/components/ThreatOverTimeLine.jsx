// src/components/ThreatDashboard.jsx
import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import PeriodFilter from "../../../../core/components/TimelineFilter";
import InfoTooltip from "../../../../core/components/InfoTip";
import { ChevronDown } from "lucide-react";

// ---------- ICON IMPORTS (All + Fallback) ----------
import twitterLogo from "../../../../assets/twitter.png";
import instagramLogo from "../../../../assets/Instagram.png";
import FbLogo from "../../../../assets/FBS.png";
import adsLogo from "../../../../assets/ads.png";
import apkLogo from "../../../../assets/apks.png";
import urlLogo from "../../../../assets/url.png";
import {
  trendOverTimeApi,
  actionStatusApi,
} from "../../../../Store/Brandfence/API/DashboardSlice.jsx";
import { useDispatch } from "react-redux";

// Fallback globe icon
// import Globe from '../../../../assets/globe.png'; // Ensure this exists

const ThreatDashboard = () => {
  const [leftFilter, setLeftFilter] = useState("3months");
  const [trendData, setTrendData] = useState([]);
  const [loadingTrend, setLoadingTrend] = useState(false);
  const [errorTrend, setErrorTrend] = useState(null);

  const [selected, setSelected] = useState({
    total: true,
    critical: true,
    high: true,
    medium: true,
    low: true,
  });
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  const [activeTab, setActiveTab] = useState("summary");
  const [rightFilter, setRightFilter] = useState("7days");
  const [actionData, setActionData] = useState(null);
  const [loadingAction, setLoadingAction] = useState(false);
  const [errorAction, setErrorAction] = useState(null);

  // ---------- DYNAMIC ICON RESOLVER ----------
  const getPlatformIcon = (platform) => {
    const normalized = (platform || "").toLowerCase().trim();
    const iconMap = {
      twitter: twitterLogo,
      "twitter/x": twitterLogo,
      instagram: instagramLogo,
      fb: FbLogo,
      url: urlLogo,
      ads: adsLogo,
    };
    return iconMap[normalized];
  };

  /* ---------- Date Helpers ---------- */
  const formatDate = (date) => {
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const getDateRange = (filter) => {
    const end = new Date();
    const start = new Date();
    if (filter === "7days") start.setDate(end.getDate() - 6);
    else if (filter === "3months") {
      start.setMonth(end.getMonth() - 3);
      start.setDate(1);
    } else if (filter === "12months") {
      start.setFullYear(end.getFullYear() - 1);
      start.setMonth(0);
      start.setDate(1);
    }
    return `${formatDate(start)}–${formatDate(end)}`;
  };

  const formatRequestDate = (date) => {
    const pad = (n) => n.toString().padStart(2, "0");
    const ms = date.getMilliseconds().toString().padStart(3, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
      date.getDate()
    )}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(
      date.getSeconds()
    )}.${ms}Z`;
  };

  /* ---------- Unified Payload Builder ---------- */
  const getPayload = (filter) => {
    const end = new Date();
    const start = new Date();

    // Default period values for trend chart
    let period = filter;
    let startDate = formatRequestDate(start);
    let endDate = formatRequestDate(end);

    if (filter === "7days") {
      start.setDate(end.getDate() - 7);
    } else if (filter === "3months") {
      start.setMonth(end.getMonth() - 3);
    } else if (filter === "12months") {
      start.setFullYear(end.getFullYear() - 1);
    }

    startDate = formatRequestDate(start);
    endDate = formatRequestDate(end);

    // Action API sort mapping
    const actionSortMap = {
      "7days": "last_week",
      "3months": "last_month",
    };
    const sort = actionSortMap[filter] || "last_month";

    return {
      // For Trend API
      severities: ["CRITICAL", "HIGH", "MEDIUM", "LOW"],
      period,
      start_date: startDate,
      end_date: endDate,

      // For Action API
      sort,
    };
  };

  const getDisplayText = (filter) => {
    return (
      { "7days": "7 days", "3months": "3 Months", "12months": "12 Months" }[
        filter
      ] || "3 Months"
    );
  };

  /* ---------- PASCAL CASE WEEK RANGE (Oct 1-5) ---------- */
  const generatePascalWeekMap = (startDate) => {
    const map = {};
    let current = new Date(startDate);
    const end = new Date();
    end.setMonth(end.getMonth() + 1);

    let week = 1;
    while (current <= end) {
      const weekStart = new Date(current);
      const weekEnd = new Date(current);
      weekEnd.setDate(weekStart.getDate() + 6);
      if (weekEnd > end) weekEnd.setDate(end.getDate());

      const month = weekStart.toLocaleDateString("en-US", { month: "short" });
      const startDay = weekStart.getDate();
      const endDay = weekEnd.getDate();

      map[`Week ${week}`] = `${month} ${startDay}-${endDay}`;

      current.setDate(current.getDate() + 7);
      week++;
    }
    return map;
  };

  const pascalWeekMap = useMemo(() => {
    if (leftFilter !== "3months") return {};
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
    threeMonthsAgo.setDate(1);
    return generatePascalWeekMap(threeMonthsAgo);
  }, [leftFilter]);

  const xAxisTickFormatter = useMemo(() => {
    if (leftFilter === "7days") return (v) => v;
    if (leftFilter === "3months") {
      return (label) => pascalWeekMap[label] || label;
    }
    return (v) => v.split(" ")[0];
  }, [leftFilter, pascalWeekMap]);

  const sortChartData = (raw) => {
    if (leftFilter === "7days") {
      const order = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      return raw.sort(
        (a, b) => order.indexOf(a.month) - order.indexOf(b.month)
      );
    }
    if (leftFilter === "3months") {
      return raw.sort((a, b) => {
        const aNum = parseInt(a.month.match(/Week (\d+)/)?.[1] || "0");
        const bNum = parseInt(b.month.match(/Week (\d+)/)?.[1] || "0");
        return aNum - bNum;
      });
    }
    return raw.sort((a, b) => {
      const aDate = new Date(
        a.month.split(" ")[0] + " 1, " + new Date().getFullYear()
      );
      const bDate = new Date(
        b.month.split(" ")[0] + " 1, " + new Date().getFullYear()
      );
      return aDate - bDate;
    });
  };

  /* ---------- Custom Tooltip – Pascal Case with Descending Order ---------- */
  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload || payload.length === 0) return null;

    const legendOrder = [
      { key: "total", label: "Total", color: "#60a5fa" },
      { key: "critical", label: "Critical", color: "#f87171" },
      { key: "high", label: "High", color: "#fbbf24" },
      { key: "medium", label: "Medium", color: "#a3e635" },
      { key: "low", label: "Low", color: "#34d399" },
    ].filter((item) => selected[item.key]);

    const values = legendOrder.map((item) => {
      const pl = payload.find((p) => p.dataKey === item.key);
      return { ...item, value: pl ? pl.value : 0 };
    });

    // Sort values in descending order by value
    const sortedValues = values.sort((a, b) => b.value - a.value);

    const displayLabel =
      leftFilter === "3months" ? pascalWeekMap[label] || label : label;

    return (
      <div className="bg-white p-3 rounded-md border border-gray-200 shadow-sm text-xs">
        <p className="font-medium text-gray-900 mb-1">{displayLabel}</p>
        {sortedValues.map(({ label, value, color }) => (
          <div key={label} className="flex items-center gap-2 mt-1">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: color }}
            />
            <span className="text-gray-700">{label}:</span>
            <span className="font-medium">{formatYAxis(value)}</span>
          </div>
        ))}
      </div>
    );
  };

  const dispatch = useDispatch();

  /* ---------- Fetch Trend Data ---------- */
  useEffect(() => {
    const fetchTrendData = async () => {
      setLoadingTrend(true);
      setErrorTrend(null);
      try {
        const payload = getPayload(leftFilter);

        // Call your thunk instead of fetch
        const res = await dispatch(
          trendOverTimeApi({
            severities: payload.severities,
            period: payload.period,
            start_date: payload.start_date,
            end_date: payload.end_date,
          })
        ).unwrap();

        const data = res?.data.data ?? res;
        if (!data?.trend_counts) throw new Error("Invalid API response");

        const sevCounts = data.severity_counts || {};
        const totalCount = data.total_count || 0;
        const isEmpty = Object.keys(sevCounts).length === 0;

        const proportions = {};
        if (isEmpty) {
          ["CRITICAL", "HIGH", "MEDIUM", "LOW"].forEach(
            (s) => (proportions[s] = 0)
          );
        } else {
          let sum = 0;
          Object.entries(sevCounts).forEach(([sev, cnt]) => {
            const key = sev.toUpperCase();
            proportions[key] = cnt;
            sum += cnt;
          });
          const scale = sum > 0 ? totalCount / sum : 1;
          Object.keys(proportions).forEach((k) => (proportions[k] *= scale));
        }

        const chartData = Object.entries(data.trend_counts).map(
          ([label, total]) => {
            const point = { month: label, total };
            if (isEmpty) {
              point.critical = point.high = point.medium = point.low = 0;
            } else {
              point.critical =
                totalCount > 0
                  ? Math.round(
                      (proportions.CRITICAL || 0) * (total / totalCount)
                    )
                  : 0;
              point.high =
                totalCount > 0
                  ? Math.round((proportions.HIGH || 0) * (total / totalCount))
                  : 0;
              point.medium =
                totalCount > 0
                  ? Math.round((proportions.MEDIUM || 0) * (total / totalCount))
                  : 0;
              point.low =
                totalCount > 0
                  ? Math.round((proportions.LOW || 0) * (total / totalCount))
                  : 0;
            }
            return point;
          }
        );

        setTrendData(sortChartData(chartData));
      } catch (err) {
        setErrorTrend(err?.message || "Failed to load data");
      } finally {
        setLoadingTrend(false);
      }
    };

    fetchTrendData();
  }, [leftFilter, dispatch]);

  /* ---------- Fetch Action Data ---------- */
  useEffect(() => {
    const fetchActionData = async () => {
      setLoadingAction(true);
      setErrorAction(null);
      try {
        const payload = getPayload(rightFilter);

        // Call Redux thunk instead of fetch
        const res = await dispatch(
          actionStatusApi({
            sort: payload.sort,
          })
        ).unwrap();
        // console.log(res.data.data);

        const result = res?.data || res;

        setActionData(result.data);
      } catch (err) {
        setErrorAction(err?.message || "Failed to load action data");
      } finally {
        setLoadingAction(false);
      }
    };

    fetchActionData();
  }, [rightFilter, dispatch]);

  const formatYAxis = (value) => {
    if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
    if (value >= 1_000) return `${Math.round(value / 1_000)}k`;
    return value;
  };

  const renderLegend = () => {
    const items = [
      { key: "total", label: "Total", color: "#60a5fa" },
      { key: "critical", label: "Critical", color: "#f87171" },
      { key: "high", label: "High", color: "#fbbf24" },
      { key: "medium", label: "Medium", color: "#a3e635" },
      { key: "low", label: "Low", color: "#34d399" },
    ].filter((item) => selected[item.key]);

    if (items.length === 0) return null;

    return (
      <div className="flex items-center gap-6">
        {items.map((item) => (
          <div key={item.key} className="flex items-center gap-1.5">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-xs text-gray-700">{item.label}</span>
          </div>
        ))}
      </div>
    );
  };

  const formatListDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const getTabData = () => {
    if (!actionData?.top_apps) return { list: [], emptyMsg: "No data" };
    if (activeTab === "summary") return null;

    const statusMap = {
      takedown: "INITIATED",
      pending: "PENDING",
      successful: "SUCCESS",
    };
    const key = statusMap[activeTab];
    const list = actionData.top_apps[key] || [];
    const emptyMsg =
      key === "SUCCESS"
        ? "No successful takedowns"
        : key === "PENDING"
        ? "No pending requests"
        : "No requests placed";

    return { list, emptyMsg };
  };

  const getSuccessRate = () => {
    if (!actionData?.summary) return 0;
    const { SUCCESS, INITIATED, PENDING } = actionData.summary;
    const total = SUCCESS + INITIATED + PENDING;
    return total > 0 ? Math.round((SUCCESS / total) * 100) : 0;
  };

  const successRateData = [
    { time: "Mon", rate: 72 },
    { time: "Tue", rate: 78 },
    { time: "Wed", rate: 81 },
    { time: "Thu", rate: 79 },
    { time: "Fri", rate: 85 },
    { time: "Sat", rate: 88 },
    { time: "Sun", rate: getSuccessRate() },
  ];

  /* ---------- Render ---------- */
  return (
    <div className="bg-gray-50 font-sans">
      <style jsx>{`
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
        .spinner {
          animation: spin 1s linear infinite;
        }
      `}</style>

      <div className="grid grid-cols-12 gap-6">
        {/* LEFT PANEL */}
        <div className="col-span-12 lg:col-span-8 bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <h2 className="text-md font-semibold text-gray-900">
                Threats Volume Over Time
              </h2>
              <InfoTooltip text="Threat trend over selected period" />
            </div>
            <p className="text-xs text-gray-500">{getDateRange(leftFilter)}</p>

            <div className="flex items-center justify-end">
              {trendData.length > 0 && renderLegend()}
              <div className="ml-5">
                <PeriodFilter
                  periods={["7 days", "3 Months", "12 Months"]}
                  activePeriod={getDisplayText(leftFilter)}
                  onPeriodChange={(period) => {
                    const map = {
                      "7 days": "7days",
                      "3 Months": "3months",
                      "12 Months": "12months",
                    };
                    setLeftFilter(map[period]);
                  }}
                />
              </div>
            </div>

            <div className="relative w-48" ref={dropdownRef}>
              <button
                onClick={() => setShowDropdown((prev) => !prev)}
                className="flex items-center justify-between w-full px-4 py-2 text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <span className="text-gray-700">Severity options</span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-500 transition-transform ${
                    showDropdown ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showDropdown && (
                <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-50 py-2">
                  {["total", "critical", "high", "medium", "low"].map((s) => (
                    <label
                      key={s}
                      className="flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-gray-50"
                    >
                      <input
                        type="checkbox"
                        checked={selected[s]}
                        onChange={() =>
                          setSelected((prev) => ({ ...prev, [s]: !prev[s] }))
                        }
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
          </div>

          {errorTrend && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-md mb-4 mt-4">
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
            <ResponsiveContainer width="100%" height={340} className="mt-6">
              <LineChart
                data={trendData}
                margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#e5e7eb"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 11, fill: "#6b7280" }}
                  axisLine={{ stroke: "#e5e7eb" }}
                  tickLine={false}
                  tickFormatter={xAxisTickFormatter}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#6b7280" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={formatYAxis}
                />
                <Tooltip content={<CustomTooltip />} />

                {selected.total && (
                  <Line
                    type="monotone"
                    dataKey="total"
                    stroke="#60a5fa"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Total"
                    dot={false}
                  />
                )}
                {selected.critical && (
                  <Line
                    type="monotone"
                    dataKey="critical"
                    stroke="#f87171"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Critical"
                    dot={false}
                  />
                )}
                {selected.high && (
                  <Line
                    type="monotone"
                    dataKey="high"
                    stroke="#fbbf24"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="High"
                    dot={false}
                  />
                )}
                {selected.medium && (
                  <Line
                    type="monotone"
                    dataKey="medium"
                    stroke="#a3e635"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Medium"
                    dot={false}
                  />
                )}
                {selected.low && (
                  <Line
                    type="monotone"
                    dataKey="low"
                    stroke="#34d399"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Low"
                    dot={false}
                  />
                )}
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* RIGHT PANEL – ACTION CENTER */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h3 className="text-md font-semibold text-gray-900">
                Action Center
              </h3>
              <InfoTooltip text="Historical timeline showing how threat volume changed across severity levels within the selected date range." />
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab("summary")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === "summary"
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                Summary
              </button>
              <button
                onClick={() => setActiveTab("takedown")}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === "takedown"
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                Takedown Request
              </button>
            </div>

            <select
              value={rightFilter}
              onChange={(e) => setRightFilter(e.target.value)}
              className="px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="7days">Last Week</option>
              <option value="3months">Last Month</option>
            </select>
          </div>

          {errorAction && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-md mb-4">
              {errorAction}
            </div>
          )}

          {loadingAction ? (
            <div className="flex justify-center items-center h-32">
              <div className="w-8 h-8 border-4 border-gray-200 border-t-blue-600 rounded-full spinner" />
            </div>
          ) : !actionData ? (
            <div className="text-center text-gray-500 text-sm">
              No data available
            </div>
          ) : activeTab === "summary" ? (
            <div className="space-y-5">
              {/* Summary Stats */}
              <div className="bg-gray-900 rounded-lg p-4 text-white">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-4xl font-bold mb-1">
                      {actionData.summary.SUCCESS +
                        actionData.summary.INITIATED +
                        actionData.summary.PENDING}
                    </div>
                    <div className="text-sm text-gray-400">
                      Takedowns Requested
                    </div>
                  </div>
                  <div className="flex flex-col gap-3 mt-1">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                      <span className="text-sm">Successful</span>
                      <span className="text-base font-semibold ml-2">
                        {actionData.summary.SUCCESS}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                      <span className="text-sm">In Progress</span>
                      <span className="text-base font-semibold ml-2">
                        {actionData.summary.INITIATED}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                      <span className="text-sm">Pending</span>
                      <span className="text-base font-semibold ml-2">
                        {actionData.summary.PENDING}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Success Rate Chart */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3">
                  Takedown Success Rate
                </h4>
                <ResponsiveContainer width="100%" height={225}>
                  <AreaChart data={successRateData}>
                    <defs>
                      <linearGradient
                        id="colorRate"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#3b82f6"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor="#3b82f6"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis
                      dataKey="time"
                      tick={{ fontSize: 11, fill: "#6b7280" }}
                      axisLine={{ stroke: "#e5e7eb" }}
                    />
                    <YAxis hide />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "white",
                        border: "1px solid #e5e7eb",
                        borderRadius: "6px",
                        fontSize: "12px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="rate"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorRate)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          ) : (
            /* Takedown Request Tab – List with Dynamic Icons */
            <div className="space-y-3 max-h-96 overflow-y-auto">
              <div className="flex border-b border-gray-200 text-xs font-medium">
                <button
                  onClick={() => setActiveTab("takedown")}
                  className={`flex-1 py-2 ${
                    activeTab === "takedown"
                      ? "text-blue-600 border-b-2 border-blue-600"
                      : "text-gray-600"
                  }`}
                >
                  Request Placed
                </button>
                <button
                  onClick={() => setActiveTab("pending")}
                  className={`flex-1 py-2 ${
                    activeTab === "pending"
                      ? "text-blue-600 border-b-2 border-blue-600"
                      : "text-gray-600"
                  }`}
                >
                  Pending
                </button>
                <button
                  onClick={() => setActiveTab("successful")}
                  className={`flex-1 py-2 ${
                    activeTab === "successful"
                      ? "text-blue-600 border-b-2 border-blue-600"
                      : "text-gray-600"
                  }`}
                >
                  Successful
                </button>
              </div>

              {(() => {
                const { list, emptyMsg } = getTabData();
                return list.length > 0 ? (
                  list.map((item, i) => {
                    const logoSrc = getPlatformIcon(item.threatSource);
                    return (
                      <div
                        key={i}
                        className="flex items-center gap-3 py-2 border-b border-gray-100"
                      >
                        <img
                          src={logoSrc}
                          alt={item.threatSource}
                          className="w-5 h-5 object-contain"
                          onError={(e) => {
                            e.target.src = Globe;
                            e.target.onerror = null;
                          }}
                        />
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-900">
                            {item.companyName || "Unknown"}
                          </div>
                          <div className="text-xs text-gray-500">
                            Malicious URL
                          </div>
                        </div>
                        <div className="text-xs text-gray-500">
                          {formatListDate(item.createdAt)}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center text-gray-500 text-sm py-4">
                    {emptyMsg}
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ThreatDashboard;
