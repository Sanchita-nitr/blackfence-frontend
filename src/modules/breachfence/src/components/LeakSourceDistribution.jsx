// LeakSourceDistribution.jsx (Updated)
import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import PeriodDropdown from "../../../../core/components/PeriodDropdown";
import InfoTooltip from "../../../../core/components/InfoTip";

function LeakSourceDistribution() {
  const [distribution, setDistribution] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedFilter, setSelectedFilter] = useState("This Month");
  const [dropdownOpen, setDropdownOpen] = useState(false);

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

  const formatTitle = (t) =>
    t
      ? t
          .replace(/_/g, " ")
          .split(" ")
          .map((w) =>
            w.length <= 3 && /^[A-Z0-9]+$/.test(w)
              ? w
              : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
          )
          .join(" ")
      : "";

  const fetchDistribution = async (filterValue) => {
    try {
      setLoading(true);
      setError(null);
      const { data } = await axios.post(
        `${BASE_URL}v1/dashboard/get-leak-source-distribution`,
        { search: filterValue }
      );
      if (data.success) setDistribution(data.data?.distribution ?? []);
      else setError("Failed to fetch data");
    } catch (e) {
      console.error(e);
      setError("Error loading data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const selectedOption = filters.find((opt) => opt.label === selectedFilter);
    if (selectedOption) {
      fetchDistribution(selectedOption.value);
    }
  }, [selectedFilter]);

  const groupedData = useMemo(() => {
    return distribution.map(({ title, total, severity_breakdown }) => {
      const { Critical = 0, High = 0, Medium = 0, Low = 0 } = severity_breakdown || {};
      return {
        name: title,
        CRITICAL: Critical,
        HIGH: High,
        MEDIUM: Medium,
        LOW: Low,
        total: total || 0,
      };
    });
  }, [distribution]);

  const maxTotal = Math.max(...groupedData.map((i) => i.total || 0), 1);

  const severityColors = {
    CRITICAL: "#FF718B",
    HIGH: "#FCB5C3",
    MEDIUM: "#F5C710",
    LOW: "#7FE47E",
  };

  const handlePeriodSelect = (period) => {
    setSelectedFilter(period);
    setDropdownOpen(false);
  };

  return (
    <div className="h-[380px] flex flex-col bg-white rounded-lg shadow p-6 border-2">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold text-gray-800">
            Leak Source Distribution
          </h2>
          <InfoTooltip text="Shows the origin of your data leaks to help you prioritise remediation." />
        </div>

        <PeriodDropdown
          isOpen={dropdownOpen}
          selectedPeriod={selectedFilter}
          options={filters}
          onToggle={() => setDropdownOpen((v) => !v)}
          onSelect={handlePeriodSelect}
          onClose={() => setDropdownOpen(false)}
        />
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <p className="text-gray-500 text-sm">Loading distribution data...</p>
        ) : error ? (
          <p className="text-red-500 text-sm">{error}</p>
        ) : groupedData.length === 0 ? (
          <p className="text-gray-500 text-sm">No data available</p>
        ) : (
          <div className="space-y-4">
            {groupedData.map((item, idx) => {
              const c = ((item.CRITICAL || 0) / maxTotal) * 100;
              const h = ((item.HIGH || 0) / maxTotal) * 100;
              const m = ((item.MEDIUM || 0) / maxTotal) * 100;
              const l = ((item.LOW || 0) / maxTotal) * 100;

              return (
                <div key={idx} className="flex items-center gap-3">
                  <span className="text-sm text-[#0D0D0D] w-28 flex-shrink-0 truncate font-semibold">
                    {formatTitle(item.name)}
                  </span>

                  <div className="flex-1 flex items-center">
                    {item.CRITICAL > 0 && (
                      <div
                        className="h-6 rounded-l"
                        style={{
                          width: `${c}%`,
                          backgroundColor: severityColors.CRITICAL,
                        }}
                      />
                    )}
                    {item.HIGH > 0 && (
                      <div
                        className="h-6"
                        style={{
                          width: `${h}%`,
                          backgroundColor: severityColors.HIGH,
                        }}
                      />
                    )}
                    {item.MEDIUM > 0 && (
                      <div
                        className="h-6"
                        style={{
                          width: `${m}%`,
                          backgroundColor: severityColors.MEDIUM,
                        }}
                      />
                    )}
                    {item.LOW > 0 && (
                      <div
                        className="h-6 rounded-r"
                        style={{
                          width: `${l}%`,
                          backgroundColor: severityColors.LOW,
                        }}
                      />
                    )}
                    <span className="ml-2 text-sm text-gray-600 flex-shrink-0">
                      {item.total}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap gap-6 justify-center text-sm">
        {["CRITICAL", "HIGH", "MEDIUM", "LOW"].map((sev) => (
          <div key={sev} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-sm"
              style={{ backgroundColor: severityColors[sev] }}
            />
            <span className="text-[#282828]">{sev}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LeakSourceDistribution;