// src/components/CriticalThreatSummary.jsx
import { useState, useEffect } from "react";

const CriticalThreatSummary = () => {
  const [threatsData, setThreatsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeRange, setTimeRange] = useState("last_month");

  useEffect(() => {
    const fetchThreatData = async () => {
      try {
        setLoading(true);

        // ✅ Take base URL from environment variable
        const baseUrl = import.meta.env.VITE_API_URL || "https://blackfence.test.saptanglabs.com";

        const response = await fetch(
          `${baseUrl}/api/v1/dashboard/get-critical-threats-summary`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              sort: timeRange,
            }),
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch threat data");
        }

        const data = await response.json();
        setThreatsData(data);
        setError(null);
      } catch (err) {
        console.error("Error fetching threat data:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchThreatData();
  }, [timeRange]);

  const handleTimeRangeChange = (newRange) => {
    setTimeRange(newRange);
  };

  // Default/fallback data
  const defaultThreats = [
    { label: "Critical", count: 0, color: "bg-red-400", textColor: "text-white" },
    { label: "High", count: 0, color: "bg-orange-400", textColor: "text-white" },
    { label: "Medium", count: 0, color: "bg-yellow-400", textColor: "text-gray-900" },
    { label: "Low", count: 0, color: "bg-green-400", textColor: "text-white" },
  ];

  const threats = threatsData?.threats || defaultThreats;
  const urgentLeaks = threatsData?.urgentLeaks || [];
  const dateRange = threatsData?.dateRange || "No data";

  const total = threats.reduce((sum, threat) => sum + threat.count, 0);

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-[400px] mt-10 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading threat data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-[400px] mt-10 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-2">⚠️ Error loading threat data</p>
          <p className="text-sm text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-[400px] mt-10">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold text-gray-900">Critical Threats Summary</h2>
          <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs">
            i
          </div>
        </div>

        <div className="relative">
          <select
            value={timeRange}
            onChange={(e) => handleTimeRangeChange(e.target.value)}
            className="text-sm text-gray-600 border border-gray-300 px-3 py-1 rounded hover:bg-gray-50 appearance-none pr-8 cursor-pointer"
          >
            <option value="last_week">Last Week</option>
            <option value="last_month">Last Month</option>
            <option value="last_3_months">Last 3 Months</option>
            <option value="last_year">Last Year</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-600">
            ▼
          </div>
        </div>
      </div>

      <p className="text-sm text-gray-500 mb-2">{dateRange}</p>

      <div className="mb-4">
        <p className="text-4xl font-bold text-gray-900">{total.toLocaleString()}</p>
        <p className="text-sm text-gray-600">Total Threat records</p>
      </div>

      <div className="flex gap-4 mb-4">
        {threats.map((threat, index) => (
          <div key={index} className="flex-1 flex flex-col items-center">
            <p className="text-xs text-gray-700 font-medium mb-2">{threat.label}</p>
            <div className={`w-full ${threat.color} rounded-lg px-3 py-1.5 text-center`}>
              <p className={`text-lg font-bold ${threat.textColor}`}>
                {threat.count.toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-3 mt-6">
        {urgentLeaks.length > 0 ? (
          urgentLeaks.slice(0, 3).map((leak, index) => (
            <div key={index} className="flex gap-2">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-bold">
                !
              </div>
              <p className="text-xs text-gray-700">
                <span className="font-semibold">{leak.type}:</span> {leak.description}
              </p>
            </div>
          ))
        ) : (
          <p className="text-xs text-gray-500 text-center py-4">No urgent threats at this time</p>
        )}
      </div>
    </div>
  );
};

export default CriticalThreatSummary;
