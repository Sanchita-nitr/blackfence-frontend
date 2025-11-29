import React, { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import PeriodDropdown from "../../../../core/components/PeriodDropdown";
import InfoTooltip from "../../../../core/components/InfoTip";
import { threatLandscapeApi } from "../../../../Store/Brandfence/API/DashboardSlice.jsx";
import { useDispatch } from "react-redux";

import twitterLogo from "../../../../assets/twitter.png";
import instagramLogo from "../../../../assets/Instagram.png";
import FbLogo from "../../../../assets/FBS.png";
import adsLogo from "../../../../assets/ads.png";
import apkLogo from "../../../../assets/apks.png";

const PIE_COLORS = [
  "#3B82F6",
  "#93C5FD",
  "#FDE68A",
  "#86EFAC",
  "#34D399",
  "#FCA5A5",
  "#F97316",
];

const platformLogoMap = {
  twitter: twitterLogo,
  "twitter/x": twitterLogo,
  instagram: instagramLogo,
  facebook: FbLogo,
  advertisements: adsLogo,
  apk: apkLogo,
};

const fallbackEmojis = {
  twitter: "🐦",
  instagram: "📷",
  telegram: "✈️",
  "document leaks": "📄",
  ads: "📢",
  android: "🤖",
  url: "🔗",
  domain: "🌐",
  "financial fraud": "💳",
  scribd: "📝",
};

/* ---------------- PIE CHART ---------------- */
/* ---------------- PIE CHART ---------------- */
const ThreatLandscapePie = ({ data }) => (
  <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 w-full h-full flex flex-col overflow-hidden">
    <h3 className="text-sm font-semibold text-gray-700 mb-4 flex-shrink-0">
      Threats by Category
      <span className="ml-2">
        <InfoTooltip text="Breakdown of critical threats detected across monitored platforms and sources." />
      </span>
    </h3>

    {data.length === 0 ? (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-center text-gray-500 text-sm">
          No data available
        </p>
      </div>
    ) : (
      <div className="flex flex-col items-center justify-start flex-1 min-h-0 gap-4">
        <div className="flex-shrink-0 w-full" style={{ height: '200px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                outerRadius="85%"
                dataKey="count"
                nameKey="category"
                strokeWidth={0}
              >
                {data.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex flex-col gap-2 w-full overflow-y-auto px-2">
          {data.map((entry, i) => (
            <div key={entry.category} className="flex items-center gap-2 flex-shrink-0">
              <div
                className="w-4 h-3 rounded-md flex-shrink-0"
                style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }}
              />
              <span className="text-xs text-gray-700 flex-1 truncate">
                {entry.category}
              </span>
              <span className="text-xs font-semibold text-gray-900 flex-shrink-0">
                {entry.count}
              </span>
            </div>
          ))}
        </div>
      </div>
    )}
  </div>
);

/* ---------------- SOURCE PLATFORM GRID ---------------- */
const ThreatSourceBar = ({ data = [] }) => {
  const platformCount = data.length;

  return (
    <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 w-full h-full flex flex-col overflow-hidden">
      <div className="flex items-center justify-between mb-2 flex-shrink-0">
        <h3 className="text-xs font-semibold text-gray-700 truncate">
          Threats by Source
        </h3>
      </div>
      
      <div className="text-xs text-gray-600 mb-2 flex-shrink-0">
        <h3 className="text-xs font-semibold text-gray-700 truncate">
          Total Platform :<span className="font-semibold text-green-500">{platformCount}</span>
        </h3>
      </div>
      
      <div className="overflow-y-auto overflow-x-hidden flex-1 min-h-0">
        <div className="flex flex-col gap-1.5">
          {data.map((platform, i) => {
            const count =
              platform.critical + platform.high + platform.medium + platform.low;

            const platformKey = platform.platform.toLowerCase();
            const logoSrc = platformLogoMap[platformKey];
            const fallbackEmoji = fallbackEmojis[platformKey] || "📊";

            return (
              <div
                key={i}
                className="bg-white border border-gray-200 rounded-md p-1.5 hover:shadow-md transition cursor-default min-w-0"
              >
                <div className="flex flex-col items-center text-center gap-0.5 min-w-0 w-full">
                  {/* Logo */}
                  <div className="w-7 h-7 rounded-full bg-gray-50 flex items-center justify-center overflow-hidden border border-gray-200 flex-shrink-0">
                    {logoSrc ? (
                      <img
                        src={logoSrc}
                        alt={platform.platform}
                        className="w-4 h-4 object-contain"
                        onError={(e) => {
                          e.target.style.display = "none";
                          e.target.nextSibling.style.display = "flex";
                        }}
                      />
                    ) : null}

                    <div
                      className={`text-sm ${
                        logoSrc ? "hidden" : "flex"
                      } items-center justify-center w-full h-full`}
                    >
                      {fallbackEmoji}
                    </div>
                  </div>

                  {/* Count */}
                  <span className="text-sm font-bold text-gray-900 leading-tight">
                    {count.toLocaleString()}
                  </span>

                  {/* Platform Name */}
                  <span className="text-[10px] text-gray-600 truncate w-full px-0.5 leading-tight">
                    {platform.platform}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {data.length === 0 && (
          <p className="text-center text-gray-500 text-xs py-4">
            No platform data available
          </p>
        )}
      </div>
    </div>
  );
};

/* ---------------- MAIN COMPONENT ---------------- */
const ThreatLandscape = () => {
  const [pieData, setPieData] = useState([]);
  const [barData, setBarData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("This Week");

  const dispatch = useDispatch();

  const getDateRange = () => {
    const now = new Date();
    const formatDate = (date) =>
      `${date.toLocaleString("default", { month: "long" })} ${date.getDate()}`;

    switch (selectedPeriod) {
      case "Today":
        return formatDate(now);
      case "This Week": {
        const start = new Date(now);
        start.setDate(now.getDate() - now.getDay());
        const end = new Date(start);
        end.setDate(start.getDate() + 6);
        return `${formatDate(start)} - ${formatDate(end)}`;
      }
      case "Last Week": {
        const start = new Date(now);
        start.setDate(now.getDate() - now.getDay() - 7);
        const end = new Date(start);
        end.setDate(start.getDate() + 6);
        return `${formatDate(start)} - ${formatDate(end)}`;
      }
      case "This Month": {
        const start = new Date(now.getFullYear(), now.getMonth(), 1);
        return `${formatDate(start)} - ${formatDate(now)}`;
      }
      case "Last Month": {
        const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const end = new Date(now.getFullYear(), now.getMonth(), 0);
        return `${formatDate(start)} - ${formatDate(end)}`;
      }
      default:
        return "";
    }
  };

  useEffect(() => {
    dispatch(
      threatLandscapeApi({
        sort: selectedPeriod.toLowerCase().replace(" ", "_"),
      })
    )
      .then((response) => {
        const data = response.payload.data.data;

        setPieData(
          data.threats_by_category.map((c) => ({
            category: c.category,
            count: c.count,
          }))
        );

        setBarData(
          data.threats_by_source_platform
            .map((p) => ({
              platform:
                p.platform === "FB"
                  ? "Facebook"
                  : p.platform === "Twitter"
                  ? "Twitter/X"
                  : p.platform,
              critical: p.critical,
              high: p.high,
              medium: p.medium,
              low: p.low,
            }))
            .sort((a, b) => {
              const countA = a.critical + a.high + a.medium + a.low;
              const countB = b.critical + b.high + b.medium + b.low;
              return countB - countA;
            })
        );

        setLoading(false);
      })
      .catch((error) => {
        setError(error.message || "Failed to fetch threat landscape data.");
        setLoading(false);
      });
  }, [dispatch, selectedPeriod]);

  const handlePeriodSelect = (period) => {
    setSelectedPeriod(period);
    setDropdownOpen(false);
  };

  return (
    <div className="bg-gray-50 overflow-y-auto">
      <div className="mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-6 w-full">

          <div className="flex items-center justify-between mb-6">
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-semibold text-gray-900">
                Threat Landscape
              </h2>
              <div className="text-sm text-gray-500">{getDateRange()}</div>
            </div>

            <PeriodDropdown
              isOpen={dropdownOpen}
              selectedPeriod={selectedPeriod}
              onToggle={() => setDropdownOpen((v) => !v)}
              onSelect={handlePeriodSelect}
              onClose={() => setDropdownOpen(false)}
            />
          </div>

          {loading && (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
            </div>
          )}

          {error && (
            <div className="text-red-600 text-center p-4 bg-red-50 rounded-md mb-4">
              Error: {error}
            </div>
          )}

          {!loading && !error && (pieData.length || barData.length) && (
            <div className="flex gap-4 w-full h-[375px]">

              {/* PIE CHART - 6 parts (60%) */}
              <div className="flex-[5]">
                <ThreatLandscapePie data={pieData} />
              </div>

              {/* PLATFORM GRID - 4 parts (40%) */}
              <div className="flex-[3]">
                <ThreatSourceBar data={barData} />
              </div>

            </div>
          )}

          {!loading && !error && !pieData.length && !barData.length && (
            <div className="text-gray-500 text-center p-8">
              No threat data available.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ThreatLandscape;