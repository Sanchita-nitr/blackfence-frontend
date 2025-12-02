// src/components/ActionCenterPanel.jsx
import React, { useState, useEffect } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import InfoTooltip from "../../../../../core/components/InfoTip";
import { actionStatusApi } from "../../../../../Store/Brandfence/API/DashboardSlice.jsx";
import { useDispatch } from "react-redux";

// Icon imports
import twitterLogo from "../../../../../assets/twitter.png";
import instagramLogo from "../../../../../assets/Instagram.png";
import FbLogo from "../../../../../assets/FBS.png";
import adsLogo from "../../../../../assets/ads.png";
import apkLogo from "../../../../../assets/apks.png";
import urlLogo from "../../../../../assets/url.png";

const ActionCenterPanel = () => {
  const [activeTab, setActiveTab] = useState("summary");
  const [rightFilter, setRightFilter] = useState("7days");
  const [actionData, setActionData] = useState(null);
  const [loadingAction, setLoadingAction] = useState(false);
  const [errorAction, setErrorAction] = useState(null);

  const dispatch = useDispatch();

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
      advertisements: adsLogo,
    };
    return iconMap[normalized];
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

  const getPayload = (filter) => {
    const actionSortMap = {
      "7days": "last_week",
      "3months": "last_month",
    };
    const sort = actionSortMap[filter] || "last_month";

    return { sort };
  };

  /* ---------- Fetch Action Data ---------- */
  useEffect(() => {
    const fetchActionData = async () => {
      setLoadingAction(true);
      setErrorAction(null);
      try {
        const payload = getPayload(rightFilter);

        const res = await dispatch(
          actionStatusApi({
            sort: payload.sort,
          })
        ).unwrap();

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

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm h-[400px] mt-10 flex flex-col">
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
              activeTab !== "summary"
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
            <ResponsiveContainer width="100%" height={100}>
              <AreaChart data={successRateData}>
                <defs>
                  <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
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
        <div className="space-y-3 flex flex-col flex-1 overflow-hidden">
          <div className="flex border-b border-gray-200 text-xs font-medium flex-shrink-0">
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

          <div className="overflow-y-auto flex-1">
            {(() => {
              const { list, emptyMsg } = getTabData();
              return list.length > 0 ? (
                <div className="space-y-3">
                  {list.map((item, i) => {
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
                            e.target.style.display = "none";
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
                          {formatListDate(item.requestedOn)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center text-gray-500 text-sm py-4">
                  {emptyMsg}
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};

export default ActionCenterPanel;