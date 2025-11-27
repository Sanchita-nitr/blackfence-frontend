import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { useState, useEffect } from "react";
import PeriodDropdown from "../../../../core/components/PeriodDropdown";
import InfoTooltip from "../../../../core/components/InfoTip";
import { useDispatch } from "react-redux";
import { leaksSummaryApi } from "../../../../Store/Breachfence/BreachDashboardSlice";

function GlobalLeakSummary({ onError }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedSummarySort, setSelectedSummarySort] = useState("Last Month");
  const [summaryData, setSummaryData] = useState(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  const calculateWidth = (value) => {
    const minWidth = 34;
    const baseWidth = 60;
    if (value === 0) return minWidth;
    const digits = value.toString().length;
    return Math.max(minWidth, baseWidth + digits * 8);
  };

  useEffect(() => {
    let cancelled = false;

    const fetchLeaksSummary = async () => {
      try {
        setLoading(true);
        onError?.(null);

        const sortKey = selectedSummarySort.toLowerCase().replace(" ", "_");
        const resp = await dispatch(
          leaksSummaryApi({ sort: sortKey })
        ).unwrap();
        const data = resp?.data ?? resp;

        if (!data?.success) throw new Error(data?.message ?? "Failed");

        if (cancelled) return;
        setSummaryData({
          totalLeakedRecords: data.data?.total_leaks ?? 0,
          severityCounts: {
            critical: data.data?.critical ?? 0,
            high: data.data?.high ?? 0,
            medium: data.data?.medium ?? 0,
            low: data.data?.low ?? 0,
          },
          urgentLeaks: data.data?.urgent_leaks ?? [],
        });
      } catch (err) {
        if (cancelled) return;

        onError?.({
          component: "GlobalLeakSummary",
          message: err.message,
          timestamp: new Date().toISOString(),
        });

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
        if (!cancelled) setLoading(false);
      }
    };

    fetchLeaksSummary();
    return () => {
      cancelled = true;
    };
  }, [selectedSummarySort]);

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
    setSelectedSummarySort(period);
    setDropdownOpen(false);
  };

  const getDateRange = () => {
    const now = new Date();
    const formatDate = (date) => {
      const months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ];
      return `${months[date.getMonth()]} ${date.getDate()}`;
    };

    switch (selectedSummarySort) {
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
      case "This Year": {
        const start = new Date(now.getFullYear(), 0, 1);
        return `${formatDate(start)} - ${formatDate(now)}`;
      }
      case "Last Year": {
        const start = new Date(now.getFullYear() - 1, 0, 1);
        const end = new Date(now.getFullYear() - 1, 11, 31);
        return `${formatDate(start)} - ${formatDate(end)}`;
      }
      case "Total":
        return "All Time";
      default:
        return "";
    }
  };

  if (loading) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-white rounded-lg shadow">
        <span className="text-gray-500">Loading...</span>
      </div>
    );
  }

  return (
    // <Card className="h-[32vh] flex flex-col rounded-lg shadow p-6 bg-white">
    //   <CardHeader className="flex items-center justify-between p-0 mb-4">
    //     <div className="flex w-full items-center justify-between">
    //       <div className="flex flex-col gap-1">
    //         <div className="flex items-center gap-2">
    //           <CardTitle className="text-md font-semibold">
    //             Critical Leak Summary
    //           </CardTitle>
    //           <InfoTooltip text="Quick view of your organisation's most urgent and critical data leaks." />
    //         </div>
    //         <div className="text-sm text-gray-500">{getDateRange()}</div>
    //       </div>

    //       <PeriodDropdown
    //         isOpen={dropdownOpen}
    //         selectedPeriod={selectedSummarySort}
    //         onToggle={() => setDropdownOpen((v) => !v)}
    //         onSelect={handlePeriodSelect}
    //         onClose={() => setDropdownOpen(false)}
    //       />
    //     </div>
    //   </CardHeader>

    //   <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
    //     <div className="flex items-baseline justify-between mb-4">
    //       <div className="text-4xl font-bold">
    //         {summaryData?.totalLeakedRecords?.toLocaleString() ?? "0"}
    //       </div>
    //       <div className="text-sm text-gray-500">Total Leaked Records</div>
    //     </div>

    //     <div className="flex flex-row mb-4 w-full">
    //       {["critical", "high", "medium", "low"].map((lvl) => (
    //         <div key={lvl} className="flex flex-col items-center w-full">
    //           <span className="text-xs capitalize text-gray-600">{lvl}</span>
    //           <span
    //             className="mt-1 px-3 py-1 rounded-full text-sm font-medium flex items-center justify-center transition-all duration-300"
    //             style={{
    //               width: `${calculateWidth(
    //                 summaryData?.severityCounts?.[lvl] ?? 0
    //               )}%`,
    //               height: "33px",
    //               background: getSeverityColor(lvl),
    //               color: lvl === "critical" ? "white" : "black",
    //             }}
    //           >
    //             {summaryData?.severityCounts?.[lvl] ?? 0}
    //           </span>
    //         </div>
    //       ))}
    //     </div>

    //     {/* <div className="flex-1 overflow-y-auto space-y-2 text-sm">
    //       {summaryData?.urgentLeaks?.length ? (
    //         summaryData.urgentLeaks.map((leak, i) => (
    //           <div key={i} className="flex items-start gap-2">
    //             <AlertCircle
    //               className="w-4 h-4 mt-0.5 flex-shrink-0"
    //               style={{ color: getSeverityColor(leak.severity) }}
    //             />
    //             <span>{leak.message}</span>
    //           </div>
    //         ))
    //       ) : (
    //         <div className="text-gray-500">No leaks summary found.</div>
    //       )}
    //     </div> */}
    //   </CardContent>
    // </Card>
    <Card className="h-auto md:h-[34vh] flex flex-col rounded-lg shadow p-4 md:p-6 bg-white">
      <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between p-0 mb-4 gap-2">
        <div className="flex flex-col w-full">
          <div className="flex items-center gap-2 flex-wrap">
            <CardTitle className="text-sm md:text-md font-semibold">
              Critical Leak Summary
            </CardTitle>
            <InfoTooltip text="Quick view of your organisation's most urgent and critical data leaks." />
          </div>
          <div className="text-xs md:text-sm text-gray-500">
            {getDateRange()}
          </div>
        </div>

        <div className="mt-2 md:mt-0 w-full md:w-auto flex justify-end">
          <PeriodDropdown
            isOpen={dropdownOpen}
            selectedPeriod={selectedSummarySort}
            onToggle={() => setDropdownOpen((v) => !v)}
            onSelect={handlePeriodSelect}
            onClose={() => setDropdownOpen(false)}
          />
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-4">
          <div className="text-3xl md:text-4xl font-bold">
            {summaryData?.totalLeakedRecords?.toLocaleString() ?? "0"}
          </div>
          <div className="text-xs md:text-sm text-gray-500">
            Total Leaked Records
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 sm:gap-0 mb-4 w-full">
          {["critical", "high", "medium", "low"].map((lvl) => (
            <div key={lvl} className="flex flex-col items-center w-full">
              <span className="text-xs capitalize text-gray-600">{lvl}</span>
              <span
                className="mt-1 px-2 md:px-3 py-1 rounded-full text-sm font-medium flex items-center justify-center transition-all duration-300 w-full sm:w-auto"
                style={{
                  minWidth: `${calculateWidth(
                    summaryData?.severityCounts?.[lvl] ?? 0
                  )}px`,
                  background: getSeverityColor(lvl),
                  color: lvl === "critical" ? "white" : "black",
                }}
              >
                {summaryData?.severityCounts?.[lvl] ?? 0}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default GlobalLeakSummary;
