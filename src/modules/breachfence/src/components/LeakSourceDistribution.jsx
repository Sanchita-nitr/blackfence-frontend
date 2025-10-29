import { useEffect, useState, useMemo } from "react";
import axios from "axios";

function LeakSourceDistribution() {
  const [distribution, setDistribution] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState("this_year");

  const formatTitle = (title) => {
    if (!title) return "";
    return title
      .replace(/_/g, " ")
      .split(" ")
      .map((word) => {
        if (word.length <= 3 && /^[A-Z0-9]+$/.test(word)) return word;
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      })
      .join(" ");
  };

  const BASE_URL = "https://blackfence.test.saptanglabs.com/api/";

  const filters = [
    { label: "Today", value: "today" },
    { label: "This Week", value: "this_week" },
    { label: "Last Week", value: "last_week" },
    { label: "This Month", value: "this_month" },
    { label: "Last Month", value: "last_month" },
    { label: "This Year", value: "this_year" },
    { label: "Last Year", value: "last_year" },
  ];

  const fetchDistribution = async (filterValue) => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.post(
        `${BASE_URL}v1/dashboard/get-leak-source-distribution`,
        { search: filterValue }
      );

      if (response.data.success) {
        setDistribution(response.data.data?.distribution || []);
      } else {
        setError("Failed to fetch leak source distribution");
      }
    } catch (err) {
      console.error("Error fetching leak source distribution:", err);
      setError("Error loading data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDistribution(selectedFilter);
  }, [selectedFilter]);

  const groupedData = useMemo(() => {
    const grouped = {};

    distribution.forEach((item) => {
      const { title, count, severity } = item;
      if (!grouped[title]) {
        grouped[title] = {
          name: title,
          HIGH: 0,
          MEDIUM: 0,
          LOW: 0,
          CRITICAL: 0,
          total: 0,
        };
      }
      grouped[title][severity] = (grouped[title][severity] || 0) + count;
      grouped[title].total += count;
    });

    return Object.values(grouped);
  }, [distribution]);

  const maxTotal = Math.max(...groupedData.map((item) => item.total || 0), 1);

  // ✅ Define consistent severity colors (same for bars + legend)
  const severityColors = {
    CRITICAL: "#FF718B",
    HIGH: "#FCB5C3",
    MEDIUM: "#F5C710",
    LOW: "#7FE47E",
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 h-[360px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold text-gray-800">
            Leak Source Distribution
          </h2>
          <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">i</span>
          </div>
        </div>

        <select
          className="px-3 py-1 border border-blue-500 text-blue-600 text-sm rounded bg-white cursor-pointer focus:outline-none"
          value={selectedFilter}
          onChange={(e) => setSelectedFilter(e.target.value)}
        >
          {filters.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
      </div>

      {/* Loading / Error / No Data */}
      {loading ? (
        <div className="text-gray-500 text-sm">
          Loading distribution data...
        </div>
      ) : error ? (
        <div className="text-red-500 text-sm">{error}</div>
      ) : groupedData.length === 0 ? (
        <div className="text-gray-500 text-sm">No data available</div>
      ) : (
        <>
          {/* Bars */}
          <div className="space-y-4">
            {groupedData.map((item, index) => {
              const criticalPercent = ((item.CRITICAL || 0) / maxTotal) * 100;
              const highPercent = ((item.HIGH || 0) / maxTotal) * 100;
              const mediumPercent = ((item.MEDIUM || 0) / maxTotal) * 100;
              const lowPercent = ((item.LOW || 0) / maxTotal) * 100;

              return (
                <div key={index} className="flex items-center gap-3">
                  <span className="text-sm text-[#0D0D0D] w-28 flex-shrink-0 truncate font-inter font-semibold">
                    {formatTitle(item.name)}
                  </span>

                  <div className="flex-1 flex items-center">
                    {item.CRITICAL > 0 && (
                      <div
                        className="h-6 rounded-l"
                        style={{
                          width: `${criticalPercent}%`,
                          backgroundColor: severityColors.CRITICAL,
                        }}
                      ></div>
                    )}
                    {item.HIGH > 0 && (
                      <div
                        className="h-6"
                        style={{
                          width: `${highPercent}%`,
                          backgroundColor: severityColors.HIGH,
                        }}
                      ></div>
                    )}
                    {item.MEDIUM > 0 && (
                      <div
                        className="h-6"
                        style={{
                          width: `${mediumPercent}%`,
                          backgroundColor: severityColors.MEDIUM,
                        }}
                      ></div>
                    )}
                    {item.LOW > 0 && (
                      <div
                        className="h-6 rounded-r"
                        style={{
                          width: `${lowPercent}%`,
                          backgroundColor: severityColors.LOW,
                        }}
                      ></div>
                    )}
                    <span className="text-sm text-gray-600 ml-2 flex-shrink-0">
                      {item.total}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="mt-6 flex flex-wrap gap-6 text-sm items-center justify-center font-inter">
            <div className="flex items-center justify-center gap-2">
              <div
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: severityColors.CRITICAL }}
              ></div>
              <span className="text-[#282828]">Critical</span>
            </div>
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: severityColors.HIGH }}
              ></div>
              <span className="text-[#282828]">High</span>
            </div>
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: severityColors.MEDIUM }}
              ></div>
              <span className="text-[#282828]">Medium</span>
            </div>
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: severityColors.LOW }}
              ></div>
              <span className="text-[#282828]">Low</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default LeakSourceDistribution;
