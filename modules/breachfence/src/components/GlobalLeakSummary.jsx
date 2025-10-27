import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Info, AlertCircle, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useRef, useEffect } from "react";
import axios from "axios";

function GlobalLeakSummary({ onError }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("Today");
  const [summaryData, setSummaryData] = useState(null);
  const [loading, setLoading] = useState(true);
  const dropdownRef = useRef(null);

  const periods = [
    "Today",
    "This Week",
    "Last Week",
    "This Month",
    "Last Month",
    "This Year",
    "Total"
  ];

  const calculateWidth = (value) => {
  const minWidth = 64; // Minimum width for containers
  const baseWidth = 50; // Base width
  
  if (value === 0) return minWidth;
  
  // Add 8px for each digit in the number
  const digits = value.toString().length;
  const dynamicWidth = baseWidth + (digits * 8);
  
  return Math.max(minWidth, dynamicWidth);
};

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    fetchLeaksSummary();
  }, [selectedPeriod]);

  const fetchLeaksSummary = async () => {
    try {
      setLoading(true);
      if (onError) onError(null); // Clear previous errors

      const response = await axios.post(
        `http://blackfence.test.saptanglabs.com/api/v1/dashboard/get-leaks-summary`,
        { sort: "" }
      );

      // Log the response to debug
      console.log("API Response:", response.data);

      // Transform API response to match component structure
      const transformedData = {
        totalLeakedRecords: response.data.data?.total_leaks || 0,
        severityCounts: {
          critical: response.data.data?.critical || 0,
          high: response.data.data?.high || 0,
          medium: response.data.data?.medium || 0,
          low: response.data.data?.low || 0
        },
        urgentLeaks: response.data.data?.urgent_leaks || []
      };
      
      setSummaryData(transformedData);
    } catch (err) {
      console.error("Error fetching leaks summary:", err);
      
      // Pass error to parent component
      if (onError) {
        onError({
          component: "GlobalLeakSummary",
          message: err.message,
          timestamp: new Date().toISOString()
        });
      }

      // Fallback data
      setSummaryData({
        totalLeakedRecords: 34856,
        severityCounts: {
          critical: 12,
          high: 45,
          medium: 120,
          low: 89
        },
        urgentLeaks: [
          {
            severity: "critical",
            message: "2 admin accounts exposed in fresh malware log (Redline Stealer)"
          },
          {
            severity: "critical",
            message: "8,560 corporate emails identified in new dark web credential reset"
          },
          {
            severity: "critical",
            message: "Immediate password reset required for 2 high-profile accounts due to credential exposure"
          }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (severity) => {
    const colors = {
      critical: "#FF718B",
      high: "#FCB5C3",
      medium: "#F5C710",
      low: "#7FE47E"
    };
    return colors[severity?.toLowerCase()] || "#FF718B";
  };

  if (loading) {
    return (
      <Card className="shadow" style={{ borderRadius: "10px", padding: "24px", height: "360px" }}>
        <div className="flex items-center justify-center h-full">
          <div className="text-gray-500">Loading...</div>
        </div>
      </Card>
    );
  }

  return (
    <Card
      className="shadow"
      style={{
        borderRadius: "10px",
        opacity: 1,
        gap: "24px",
        padding: "24px",
        height: "360px",
      }}
    >
      <CardHeader className="flex items-center justify-between p-0 mb-4">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2">
            <CardTitle className="text-lg font-semibold">Critical Leak Summary</CardTitle>
            <Info className="w-4 h-4 text-blue-500" />
          </div>

          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              className="px-3 py-1.5 bg-white border border-gray-300 text-blue-700 border border-blue-500 rounded text-sm flex items-center gap-1.5 hover:bg-gray-50"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            >
              <span className="text-sm font-normal">{selectedPeriod}</span>
              <ChevronDown className="w-3.5 h-3.5 text-blue-500" />
            </Button>

            {isDropdownOpen && (
              <div
                ref={dropdownRef}
                className="absolute right-0 mt-1 bg-white border border-gray-200 rounded shadow-lg z-10"
                style={{
                  width: "140px",
                  padding: "8px 0"
                }}
              >
                {periods.map((period) => (
                  <label
                    key={period}
                    className="flex items-center px-3 py-2 hover:bg-gray-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedPeriod === period}
                      onChange={() => {
                        setSelectedPeriod(period);
                        setIsDropdownOpen(false);
                      }}
                      className="w-4 h-4 mr-2 accent-blue-500"
                    />
                    <span className="text-sm">{period}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="flex items-baseline justify-between mb-4">
          <div className="text-4xl font-bold">
            {summaryData?.totalLeakedRecords?.toLocaleString() || "0"}
          </div>
          <div className="text-sm text-gray-500">Total Leaked records</div>
        </div>

        <div className="flex gap-2 mb-4 flex-wrap">
  <div>
    <span className="block text-sm">Critical</span>
    <span
      className="px-3 py-1 text-white rounded-full text-sm flex items-center justify-center transition-all duration-300 mt-1"
      style={{
        width: `${calculateWidth(summaryData?.severityCounts?.critical || 0)}px`,
        height: "33px",
        borderRadius: "10px",
        background: "#FF718B",
      }}
    >
      {summaryData?.severityCounts?.critical || 0}
    </span>
  </div>
  <div>
    <span className="block text-sm">High</span>
    <span
      className="px-3 py-1 text-[#000000] rounded-full text-sm flex items-center justify-center transition-all duration-300 mt-1"
      style={{
        width: `${calculateWidth(summaryData?.severityCounts?.high || 0)}px`,
        height: "33px",
        borderRadius: "10px",
        background: "#FCB5C3",
      }}
    >
      {summaryData?.severityCounts?.high || 0}
    </span>
  </div>
  <div>
    <span className="block text-sm">Medium</span>
    <span
      className="px-3 py-1 text-[#000000] rounded-full text-sm flex items-center justify-center transition-all duration-300 mt-1"
      style={{
        width: `${calculateWidth(summaryData?.severityCounts?.medium || 0)}px`,
        height: "33px",
        borderRadius: "10px",
        background: "#F5C710",
      }}
    >
      {summaryData?.severityCounts?.medium || 0}
    </span>
  </div>
  <div>
    <span className="block text-sm">Low</span>
    <span
      className="px-3 py-1 text-[#000000] rounded-full text-sm flex items-center justify-center transition-all duration-300 mt-1"
      style={{
        width: `${calculateWidth(summaryData?.severityCounts?.low || 0)}px`,
        height: "33px",
        borderRadius: "10px",
        background: "#7FE47E",
      }}
    >
      {summaryData?.severityCounts?.low || 0}
    </span>
  </div>
</div>
        <div className="space-y-2 text-sm overflow-y-auto" style={{ maxHeight: "140px" }}>
          {summaryData?.urgentLeaks?.map((leak, index) => (
            <div key={index} className="flex items-start gap-2">
              <AlertCircle
                className="w-4 h-4 mt-0.5 flex-shrink-0"
                style={{ color: getSeverityColor(leak.severity) }}
              />
              <span>
                <strong>{leak.title || "Most urgent leak"}:</strong> {leak.message || leak.description}
              </span>
            </div>
          )) || (
            <>
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 mt-0.5" style={{ color: "#FF718B" }} />
                <span>
                  <strong>Most urgent leak:</strong> 2 admin accounts exposed in fresh malware log (Redline
                  Stealer)
                </span>
              </div>
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 mt-0.5" style={{ color: "#FF718B" }} />
                <span>
                  <strong>Most urgent leak:</strong> 8,560 corporate emails identified in new dark web
                  credential reset
                </span>
              </div>
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 mt-0.5" style={{ color: "#FF718B" }} />
                <span>
                  <strong>Critical:</strong> Immediate password reset required for 2 high-profile accounts
                  due to credential exposure
                </span>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default GlobalLeakSummary;