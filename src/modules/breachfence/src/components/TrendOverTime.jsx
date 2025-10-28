import { useState, useEffect } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function TrendOverTime() {
  const [selectedSeverities, setSelectedSeverities] = useState({
    critical: true,
    high: false,
    medium: true,
    low: true,
  });

  const [timeRange, setTimeRange] = useState("12months");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [trendData, setTrendData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const BASE_URL = "https://blackfence.test.saptanglabs.com/api/";

  const toggleSeverity = (severity) => {
    setSelectedSeverities((prev) => ({
      ...prev,
      [severity]: !prev[severity],
    }));
  };

  // Fetch from API
  useEffect(() => {
    const fetchTrendData = async () => {
      setLoading(true);
      setError(null);

      try {
        const severities = Object.entries(selectedSeverities)
          .filter(([_, value]) => value)
          .map(([key]) => key.toUpperCase());

        const payload = {
          severities,
          period: timeRange,
        };

        const response = await axios.post(
          `${BASE_URL}v1/dashboard/get-trend-over-time`,
          payload
        );

        const resData = response.data?.data;
        if (!resData?.month_wise_counts)
          throw new Error("Invalid response format");

        // Format API data for Recharts
        const formattedData = Object.entries(resData.month_wise_counts).map(
          ([month, count]) => ({
            month, // "2025-10"
            exposed: count, // total leaked records
            identified: count * 0.7, // mock for visual, adjust if API returns real values
            resolved: count * 0.4,
            low: count * 0.2,
          })
        );

        setTrendData(formattedData);
      } catch (err) {
        console.error("Error fetching trend data:", err);
        setError("Failed to fetch trend data");
      } finally {
        setLoading(false);
      }
    };

    fetchTrendData();
  }, [timeRange, selectedSeverities]);

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold text-gray-800">
            Trend Over Time
          </h2>
          <svg
            className="w-4 h-4 text-blue-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        {/* Time Range Buttons */}
         <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span className="text-gray-600 text-sm whitespace-nowrap ml-[700px]">
              Total Leaked Records
            </span>
          
        <div className="flex gap-2">
          <button
            onClick={() => setTimeRange("7days")}
            className={`px-3 py-1 text-sm rounded ${
              timeRange === "7days"
                ? "bg-gray-100 text-gray-700"
                : "text-gray-500 hover:bg-gray-50"
            }`}
          >
            7 days
          </button>
          <button
            onClick={() => setTimeRange("3months")}
            className={`px-3 py-1 text-sm rounded ${
              timeRange === "3months"
                ? "bg-gray-100 text-gray-700"
                : "text-gray-500 hover:bg-gray-50"
            }`}
          >
            3 Months
          </button>
          <button
            onClick={() => setTimeRange("12months")}
            className={`px-3 py-1 text-sm rounded ${
              timeRange === "12months"
                ? "bg-blue-600 text-white"
                : "text-gray-500 hover:bg-gray-50"
            }`}
          >
            12 Months
          </button>
        </div>
      </div>

      {/* Severity Dropdown + Legend */}
      <div className="mb-4 flex items-center gap-6">
        {/* Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center justify-between w-48 px-4 py-2 text-sm border border-gray-300 rounded-md bg-white hover:bg-gray-50"
          >
            <span className="text-gray-700">Severity options</span>
            <svg
              className={`w-4 h-4 text-gray-400 transition-transform ${
                dropdownOpen ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {dropdownOpen && (
            <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10 p-3">
              {["critical", "high", "medium", "low"].map((sev) => (
                <label
                  key={sev}
                  className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded"
                >
                  <input
                    type="checkbox"
                    checked={selectedSeverities[sev]}
                    onChange={() => toggleSeverity(sev)}
                    className="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700 capitalize">
                    {sev}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-1 text-sm flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            {/* <span className="text-gray-600 whitespace-nowrap ml-[700px]">
              Total Leaked Records
            </span> */}
          </div>
          {/* <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span className="text-gray-600 whitespace-nowrap">Critical</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <span className="text-gray-600 whitespace-nowrap">High</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span className="text-gray-600 whitespace-nowrap">Medium</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-gray-600 whitespace-nowrap">Low</span>
          </div> */}
        </div>
      </div>

      {/* Chart */}
      {loading ? (
        <div className="text-center text-gray-500 py-10">
          Loading trend data...
        </div>
      ) : error ? (
        <div className="text-center text-red-500 py-10">{error}</div>
      ) : (
        <div className="w-full">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="month"
                tick={{ fill: "#999", fontSize: 12 }}
                axisLine={{ stroke: "#e0e0e0" }}
              />
              <YAxis
                tick={{ fill: "#999", fontSize: 12 }}
                axisLine={{ stroke: "#e0e0e0" }}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip />
              <Legend
                verticalAlign="top"
                height={36}
                iconType="circle"
                wrapperStyle={{ display: "none" }}
              />

              {/* Total Leaked Records */}
              {selectedSeverities.critical && (
                <Line
                  type="monotone"
                  dataKey="exposed"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  name="Total Leaked Records"
                />
              )}

              {/* Critical */}
              {selectedSeverities.critical && (
                <Line
                  type="monotone"
                  dataKey="identified"
                  stroke="#ef4444"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  name="Critical"
                />
              )}

              {/* Medium */}
              {selectedSeverities.medium && (
                <Line
                  type="monotone"
                  dataKey="resolved"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  name="Medium"
                />
              )}

              {/* Low */}
              {selectedSeverities.low && (
                <Line
                  type="monotone"
                  dataKey="low"
                  stroke="#10b981"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  name="Low"
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default TrendOverTime;
