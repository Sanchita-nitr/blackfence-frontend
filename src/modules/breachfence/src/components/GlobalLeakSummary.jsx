// GlobalLeakSummary.jsx (Updated)
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Info, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";
import axios from "axios";
import PeriodDropdown from "../../../../core/components/PeriodDropdown";
import InfoTooltip from "../../../../core/components/InfoTip";

function GlobalLeakSummary({ onError }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("This Month");
  const [summaryData, setSummaryData] = useState(null);
  const [loading, setLoading] = useState(true);

  const BASE_URL = "https://blackfence.test.saptanglabs.com/api/";

  const periodOptions = [
    { label: "Today", value: "today" },
    { label: "This Week", value: "this_week" },
    { label: "Last Week", value: "last_week" },
    { label: "This Month", value: "this_month" },
    { label: "Last Month", value: "last_month" },
    { label: "This Year", value: "this_year" },
    { label: "Last Year", value: "last_year" },
    { label: "Total", value: "total" },
  ];

  const calculateWidth = (value) => {
    const minWidth = 64;
    const baseWidth = 50;
    if (value === 0) return minWidth;
    const digits = value.toString().length;
    const dynamicWidth = baseWidth + digits * 8;
    return Math.max(minWidth, dynamicWidth);
  };

  useEffect(() => {
    fetchLeaksSummary();
  }, [selectedPeriod]);

  const fetchLeaksSummary = async () => {
    try {
      setLoading(true);
      if (onError) onError(null);

      const periodValue =
        periodOptions.find((p) => p.label === selectedPeriod)?.value ?? "";

      const { data } = await axios.post(
        `${BASE_URL}v1/dashboard/get-leaks-summary`,
        { sort: periodValue }
      );

      if (!data.success) throw new Error(data.message ?? "Failed");

      const transformed = {
        totalLeakedRecords: data.data?.total_leaks ?? 0,
        severityCounts: {
          critical: data.data?.critical ?? 0,
          high: data.data?.high ?? 0,
          medium: data.data?.medium ?? 0,
          low: data.data?.low ?? 0,
        },
        urgentLeaks: data.data?.urgent_leaks ?? [],
      };
      setSummaryData(transformed);
    } catch (err) {
      console.error(err);
      if (onError)
        onError({
          component: "GlobalLeakSummary",
          message: err.message,
          timestamp: new Date().toISOString(),
        });

      // fallback
      setSummaryData({
        totalLeakedRecords: 34856,
        severityCounts: { critical: 12, high: 45, medium: 120, low: 89 },
        urgentLeaks: [
          {
            severity: "critical",
            message:
              "2 admin accounts exposed in fresh malware log (Redline Stealer)",
          },
          {
            severity: "critical",
            message:
              "8,560 corporate emails identified in new dark web credential reset",
          },
          {
            severity: "critical",
            message:
              "Immediate password reset required for 2 high-profile accounts",
          },
        ],
      });
    } finally {
      setLoading(false);
    }
  };

  const getSeverityColor = (s) => {
    const map = {
      critical: "#FF718B",
      high: "#FCB5C3",
      medium: "#F5C710",
      low: "#7FE47E",
    };
    return map[s?.toLowerCase()] ?? "#FF718B";
  };

  const handlePeriodSelect = (period) => {
    setSelectedPeriod(period);
    setIsDropdownOpen(false);
  };

  if (loading) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-white rounded-lg shadow">
        <span className="text-gray-500">Loading...</span>
      </div>
    );
  }

  return (
    <Card className="h-[380px] flex flex-col rounded-lg shadow p-6 bg-[#FFFFFF]">
      <CardHeader className="flex items-center justify-between p-0 mb-4">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-2">
            <CardTitle className="text-lg font-semibold">
              Critical Leak Summary
            </CardTitle>
            <InfoTooltip text="Quick view of your organisation's most urgent and critical data leaks." />
          </div>

          {/* Period Dropdown */}
          <PeriodDropdown
            isOpen={isDropdownOpen}
            selectedPeriod={selectedPeriod}
            options={periodOptions}
            onToggle={() => setIsDropdownOpen((v) => !v)}
            onSelect={handlePeriodSelect}
            onClose={() => setIsDropdownOpen(false)}
          />
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
        {/* Total */}
        <div className="flex items-baseline justify-between mb-4">
          <div className="text-4xl font-bold">
            {summaryData?.totalLeakedRecords?.toLocaleString() ?? "0"}
          </div>
          <div className="text-sm text-gray-500">Total Leaked records</div>
        </div>

        {/* Severity pills */}
        <div className="flex gap-2 mb-4 flex-wrap">
          {["critical", "high", "medium", "low"].map((lvl) => (
            <div key={lvl}>
              <span className="flex items-center justify-center text-sm capitalize font-inter rounded px-2 py-1">
                {lvl}
              </span>

              <span
                className="mt-1 px-3 py-1 rounded-full text-sm flex items-center justify-center transition-all duration-300"
                style={{
                  width: `${calculateWidth(
                    summaryData?.severityCounts?.[lvl] ?? 0
                  )}px`,
                  height: "33px",
                  background: getSeverityColor(lvl),
                  color: lvl === "critical" ? "white" : "black",
                }}
              >
                {summaryData?.severityCounts?.[lvl] ?? 0}
              </span>
            </div>
          ))}
        </div>

        {/* Urgent list */}
        <div className="flex-1 overflow-y-auto space-y-2 text-sm">
          {summaryData?.urgentLeaks?.length ? (
            summaryData.urgentLeaks.map((leak, i) => (
              <div key={i} className="flex items-start gap-2">
                <AlertCircle
                  className="w-4 h-4 mt-0.5 flex-shrink-0"
                  style={{ color: getSeverityColor(leak.severity) }}
                />
                <span>
                  <strong>{leak.title ?? "Most urgent leak"}:</strong>{" "}
                  {leak.message}
                </span>
              </div>
            ))
          ) : (
            <div className="text-gray-500">No leaks summary found.</div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default GlobalLeakSummary;
