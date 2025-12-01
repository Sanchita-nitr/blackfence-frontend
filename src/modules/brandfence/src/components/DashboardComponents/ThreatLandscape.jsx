import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { threatLandscapeApi } from "../../../../../Store/Brandfence/API/DashboardSlice.jsx";

import ThreatLandscapeHeader from "./ThreatLandscapeHeader";
import ThreatLandscapePieChart from "./ThreatLandscapePie";           // fixed typo
import ThreatLandscapeSourceGrid from "./ThreatSourceBar";           // your file name

const ThreatLandscape = () => {
  const [pieData, setPieData] = useState([]);
  const [barData, setBarData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("This Week");

  const dispatch = useDispatch();

  // Human-readable date range shown under the title
  const getDateRange = () => {
    const now = new Date();
    const formatDate = (date) =>
      `${date.toLocaleString("default", { month: "long" })} ${date.getDate()}`;

    switch (selectedPeriod) {
      case "Today":
        return formatDate(now);
      case "This Week": {
        const start = new Date(now);
        start.setDate(now.getDate() - now.getDay()); // Sunday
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

  // Fetch data whenever the period changes
  useEffect(() => {
    setLoading(true);
    dispatch(
      threatLandscapeApi({
        sort: selectedPeriod.toLowerCase().replace(" ", "_"),
      })
    )
      .unwrap()
      .then((res) => {
        const data = res.data.data;

        // Pie chart data
        setPieData(
          data.threats_by_category.map((c) => ({
            category: c.category,
            count: c.count,
          }))
        );

        // Grid data (platforms)
        setBarData(
          data.threats_by_source_platform
            .map((p) => ({
              platform:
                p.platform === "FB"
                  ? "Facebook"
                  : p.platform === "Twitter"
                  ? "Twitter/X"
                  : p.platform,
              critical: p.critical ?? 0,
              high: p.high ?? 0,
              medium: p.medium ?? 0,
              low: p.low ?? 0,
            }))
            .sort((a, b) => {
              const countA = a.critical + a.high + a.medium + a.low;
              const countB = b.critical + b.high + b.medium + b.low;
              return countB - countA; // descending
            })
        );

        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Failed to load threat landscape data");
        setLoading(false);
      });
  }, [dispatch, selectedPeriod]);

  const handlePeriodSelect = (period) => {
    setSelectedPeriod(period);
    setDropdownOpen(false);
  };

  return (
    <div className="bg-gray-50 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-4 py-0">
        <div className="bg-white rounded-lg shadow-sm p-6">

          {/* Header with title + period dropdown */}
          <ThreatLandscapeHeader
            selectedPeriod={selectedPeriod}
            dropdownOpen={dropdownOpen}
            onToggleDropdown={setDropdownOpen}
            onSelectPeriod={handlePeriodSelect}
            dateRange={getDateRange()}
          />

          {/* Loading */}
          {loading && (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="text-red-600 text-center p-6 bg-red-50 rounded-lg">
              {error}
            </div>
          )}

          {/* Main content */}
          {!loading && !error && (pieData.length > 0 || barData.length > 0) && (
            <div className="flex gap-6 w-full h-[400px]">
              {/* Pie Chart – takes ~60% */}
              <div className="flex-[5] min-w-0">
                <ThreatLandscapePieChart data={pieData} />
              </div>

              {/* Platform Grid – takes ~40% */}
              <div className="flex-[3] min-w-0">
                <ThreatLandscapeSourceGrid data={barData} />
              </div>
            </div>
          )}

          {/* Empty state */}
          {!loading && !error && pieData.length === 0 && barData.length === 0 && (
            <div className="text-center text-gray-500 py-12">
              No threat data available for the selected period.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ThreatLandscape;