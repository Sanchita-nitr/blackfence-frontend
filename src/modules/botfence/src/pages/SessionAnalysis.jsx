import React, { useState, useEffect, lazy, Suspense } from "react";
import { Search } from "lucide-react";
import Pagination from "../../../../core/components/pagination";
import TopBlockedIps from "../components/tables/TopBlockedIps";
import CriticalApplicationPaths from "../components/tables/CriticalApplicationPaths";
import TopCountriesByBotTraffic from "../components/tables/TopCountriesBotTraffic";
import Filter from "../components/filter/filter";
import FilterPopup from "../components/filter/FilterPopup";
import { Export } from "../components/export/export";
import {
  exportTopBlockedIps,
  searchBlockedIps,
  getTopBlockedIps,
  // getReportsBotfence,
} from "../api/api";
const ReportGenerate = lazy(() =>
  import("../components/report/ReportGenerate")
);

export default function SessionAnalysis() {
  const [activeTab, setActiveTab] = useState("Top Blocked IPs");
  const [showFilter, setShowFilter] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [blockedIps, setBlockedIps] = useState([]);
  const [loading, setLoading] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState(null);

  const [showPdfModal, setShowPdfModal] = useState(false);
  // const [reportData, setReportData] = useState({});

  // ✅ Fetch default Top Blocked IPs when component mounts
  useEffect(() => {
    fetchDefaultData();
    // fetchReportData();
  }, []);

  const fetchDefaultData = async () => {
    try {
      setLoading(true);
      const response = await getTopBlockedIps();
      if (response.success && response.data) {
        setBlockedIps(transformData(response.data));
      }
    } catch (error) {
      console.error("Error fetching default Top Blocked IPs:", error);
    } finally {
      setLoading(false);
    }
  };

  // const fetchReportData = async () => {
  //   try {
  //     setLoading(true);
  //     const response = await getReportsBotfence();
  //     if (response.success && response.data) {
  //       setReportData(response.data);
  //     }
  //   } catch (error) {
  //     console.error("Error fetching default Report Data:", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  // ✅ Debounce search logic
  useEffect(() => {
    // If there are applied filters, don't trigger search
    if (appliedFilters) return;

    if (searchTerm.length < 2) {
      fetchDefaultData();
      return;
    }

    const delayDebounce = setTimeout(() => {
      fetchSearchResults(searchTerm);
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);

  const fetchSearchResults = async (query) => {
    try {
      setLoading(true);
      const response = await searchBlockedIps({ query, page: 1, limit: 10 });

      if (response?.data) {
        setBlockedIps(transformData(response.data));
      } else {
        setBlockedIps([]);
      }
    } catch (error) {
      console.error("Error searching blocked IPs:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Transform API structure to your table's expected shape
  const transformData = (dataArray) => {
    return dataArray.map((item) => ({
      clientIP: item.ipAddress,
      blockingType: item.duration,
      blockingTime: item.datetime,
      rulesTriggered: Array.isArray(item.eventDescription)
        ? item.eventDescription.join(", ")
        : "N/A",
      country: item.country,
      asn: item.asn,
      totalRequests: item.totalRequests,
      asnOrganization: item.organization,
      infratype: item.category,
    }));
  };

  // ✅ Convert filter state to API query parameters
  const buildFilterQueryParams = (filters) => {
    const params = {};

    // Blocking Types
    const selectedBlockingTypes = Object.entries(filters.blockingTypes)
      .filter(([key, value]) => value)
      .map(([key]) => {
        // Map your filter keys to API blocking types
        const typeMap = {
          type1: "30 Days blocking",
          type2: "7 Days blocking",
          type3: "Permanent blocking",
        };
        return typeMap[key];
      })
      .filter(Boolean);

    if (selectedBlockingTypes.length > 0) {
      params.blocking_types = selectedBlockingTypes.join(",");
    }

    // Date Range
    if (filters.dateRange.from) {
      params.from_date = filters.dateRange.from;
    }
    if (filters.dateRange.to) {
      params.to_date = filters.dateRange.to;
    }

    // Time (optional - combine selectedTime and timePeriod if needed)
    if (filters.selectedTime) {
      // Convert to 24-hour format if needed
      let [hours, minutes] = filters.selectedTime.split(":");
      if (filters.timePeriod === "PM" && hours !== "12") {
        hours = String(parseInt(hours) + 12);
      } else if (filters.timePeriod === "AM" && hours === "12") {
        hours = "00";
      }
      params.from_time = `${hours}:${minutes}:00`;
      params.to_time = `${hours}:${minutes}:59`;
    }

    // Rules Triggered
    const selectedRules = Object.entries(filters.rulesTriggered)
      .filter(([key, value]) => value)
      .map(([key]) => {
        // Map your filter keys to actual rule names
        const ruleMap = {
          maliciousUserAgent: "Malicious user agent",
          rule2: "Multi-Route Login",
          rule3: "Multi-Route Application Access",
          rule4: "Suspicious Activity",
        };
        return ruleMap[key];
      })
      .filter(Boolean);

    if (selectedRules.length > 0) {
      params.rules_triggered = selectedRules.join(",");
    }

    // Countries
    const selectedCountries = Object.entries(filters.countries)
      .filter(([key, value]) => value)
      .map(([key]) => {
        // Map your filter keys to country names
        const countryMap = {
          india: "India",
          unitedStates: "United States",
          france: "France",
          china: "China",
          unitedKingdom: "United Kingdom",
        };
        return countryMap[key];
      })
      .filter(Boolean);

    if (selectedCountries.length > 0) {
      params.countries = selectedCountries.join(",");
    }

    return params;
  };

  // ✅ Apply filters and fetch filtered data
  const handleApply = async (filters) => {
    console.log("Applied filters:", filters);
    setAppliedFilters(filters);
    setShowFilter(false);
    setSearchTerm(""); // Clear search when applying filters

    try {
      setLoading(true);
      const queryParams = buildFilterQueryParams(filters);

      // Use the getTopBlockedIps API with query parameters
      const queryString = new URLSearchParams(queryParams).toString();
      const response = await fetch(
        `http://127.0.0.1:8000/api/v1/SessionAndBehaviorAnalysis/get-top-blocked-ips?${queryString}`
      );
      const data = await response.json();

      if (data.success && data.data) {
        setBlockedIps(transformData(data.data));
      } else {
        setBlockedIps([]);
      }
    } catch (error) {
      console.error("Error applying filters:", error);
      setBlockedIps([]);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Clear filters
  const handleClearFilters = () => {
    setAppliedFilters(null);
    setSearchTerm("");
    fetchDefaultData();
  };

  const handleExport = async () => {
    try {
      // If filters are applied, export with filters
      if (appliedFilters) {
        const queryParams = buildFilterQueryParams(appliedFilters);
        await exportTopBlockedIps(queryParams);
      } else {
        await exportTopBlockedIps();
      }
    } catch (error) {
      alert("Failed to export CSV. Please try again.");
    }
  };

  return (
    <div className="relative w-full h-full p-4 text-black bg-white rounded-lg shadow-md">
      <div className="flex items-center justify-between">
        <div className="flex gap-8">
          {[
            "Top Blocked IPs",
            "Critical Application Paths",
            "Top Countries by Bot Traffic",
          ].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 px-1 font-medium ${
                activeTab === tab
                  ? "text-blue-600 cursor-pointer border-b-2 border-blue-600"
                  : "text-gray-500 hover:text-gray-700 cursor-pointer border-b-2 border-transparent"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "Top Blocked IPs" && (
          <div className="flex items-center gap-4">
            <div className="relative w-[417px] h-[36px]">
              <Search className="absolute w-4 h-4 text-gray-500 transform -translate-y-1/2 left-3 top-1/2" />
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                disabled={appliedFilters !== null}
                className={`w-full h-full pl-9 pr-3 bg-gray-100 text-gray-900 rounded-[10px] focus:outline-none text-sm ${
                  appliedFilters ? "opacity-50 cursor-not-allowed" : ""
                }`}
                placeholder={
                  appliedFilters
                    ? "Clear filters to search"
                    : "Search by IPs..."
                }
                aria-label="Search"
              />
            </div>

            {/* Show clear filters button if filters are applied */}
            {appliedFilters && (
              <button
                onClick={handleClearFilters}
                className="px-3 py-1.5 text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear Filters
              </button>
            )}

            <button
              onClick={() => setShowFilter(true)}
              className="border border-[#99C3FF] rounded-md w-8 h-8 px-2 py-1.5 cursor-pointer flex items-center justify-center hover:bg-blue-50 transition-colors"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M3.125 6.87502H5.70312C5.84081 7.41278 6.15356 7.88942 6.59207 8.22979C7.03057 8.57017 7.56989 8.75492 8.125 8.75492C8.68011 8.75492 9.21943 8.57017 9.65793 8.22979C10.0964 7.88942 10.4092 7.41278 10.5469 6.87502H16.875C17.0408 6.87502 17.1997 6.80917 17.3169 6.69196C17.4342 6.57475 17.5 6.41578 17.5 6.25002C17.5 6.08426 17.4342 5.92529 17.3169 5.80808C17.1997 5.69087 17.0408 5.62502 16.875 5.62502H10.5469C10.4092 5.08726 10.0964 4.61062 9.65793 4.27024C9.21943 3.92987 8.68011 3.74512 8.125 3.74512C7.56989 3.74512 7.03057 3.92987 6.59207 4.27024C6.15356 4.61062 5.84081 5.08726 5.70312 5.62502H3.125C2.95924 5.62502 2.80027 5.69087 2.68306 5.80808C2.56585 5.92529 2.5 6.08426 2.5 6.25002C2.5 6.41578 2.56585 6.57475 2.68306 6.69196C2.80027 6.80917 2.95924 6.87502 3.125 6.87502ZM8.125 5.00002C8.37223 5.00002 8.6139 5.07333 8.81946 5.21068C9.02502 5.34803 9.18524 5.54326 9.27985 5.77167C9.37446 6.00007 9.39921 6.25141 9.35098 6.49388C9.30275 6.73636 9.1837 6.95909 9.00888 7.1339C8.83407 7.30872 8.61134 7.42777 8.36886 7.476C8.12639 7.52423 7.87505 7.49948 7.64665 7.40487C7.41824 7.31026 7.22301 7.15004 7.08566 6.94448C6.94831 6.73892 6.875 6.49725 6.875 6.25002C6.875 5.9185 7.0067 5.60056 7.24112 5.36614C7.47554 5.13172 7.79348 5.00002 8.125 5.00002ZM16.875 13.125H15.5469C15.4092 12.5873 15.0964 12.1106 14.6579 11.7702C14.2194 11.4299 13.6801 11.2451 13.125 11.2451C12.5699 11.2451 12.0306 11.4299 11.5921 11.7702C11.1536 12.1106 10.8408 12.5873 10.7031 13.125H3.125C2.95924 13.125 2.80027 13.1909 2.68306 13.3081C2.56585 13.4253 2.5 13.5843 2.5 13.75C2.5 13.9158 2.56585 14.0748 2.68306 14.192C2.80027 14.3092 2.95924 14.375 3.125 14.375H10.7031C10.8408 14.9128 11.1536 15.3894 11.5921 15.7298C12.0306 16.0702 12.5699 16.2549 13.125 16.2549C13.6801 16.2549 14.2194 16.0702 14.6579 15.7298C15.0964 15.3894 15.4092 14.9128 15.5469 14.375H16.875C17.0408 14.375 17.1997 14.3092 17.3169 14.192C17.4342 14.0748 17.5 13.9158 17.5 13.75C17.5 13.5843 17.4342 13.4253 17.3169 13.3081C17.1997 13.1909 17.0408 13.125 16.875 13.125ZM13.125 15C12.8778 15 12.6361 14.9267 12.4305 14.7894C12.225 14.652 12.0648 14.4568 11.9701 14.2284C11.8755 14 11.8508 13.7486 11.899 13.5062C11.9472 13.2637 12.0663 13.041 12.2411 12.8661C12.4159 12.6913 12.6387 12.5723 12.8811 12.524C13.1236 12.4758 13.3749 12.5006 13.6034 12.5952C13.8318 12.6898 14.027 12.85 14.1643 13.0556C14.3017 13.2611 14.375 13.5028 14.375 13.75C14.375 14.0815 14.2433 14.3995 14.0089 14.6339C13.7745 14.8683 13.4565 15 13.125 15Z"
                  fill="#1E64C8"
                />
              </svg>
            </button>

            {showFilter && (
              <FilterPopup
                onApply={handleApply}
                onClose={() => setShowFilter(false)}
              />
            )}
            <Export onClick={handleExport} />
            <button
              onClick={() => setShowPdfModal(true)}
              className="flex items-center gap-2 px-4 py-2 cursor-pointer bg-blue-600 text-white rounded-lg hover:opacity-90 transition"
              aria-label="Show PDF"
            >
              Show PDF
            </button>
          </div>
        )}
      </div>

      <div className="mt-6">
        {activeTab === "Top Blocked IPs" && (
          <TopBlockedIps data={blockedIps} loading={loading} />
        )}
        {activeTab === "Critical Application Paths" && (
          <CriticalApplicationPaths />
        )}
        {activeTab === "Top Countries by Bot Traffic" && (
          <TopCountriesByBotTraffic />
        )}
      </div>
      {/* PDF Modal: lazy-load TestPdf. TestPdf itself shows the Download PDF button. */}
      {showPdfModal && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-6"
          aria-modal="true"
          role="dialog"
        >
          {/* backdrop */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setShowPdfModal(false)}
          />

          {/* modal content */}
          <div
            className="relative z-10 bg-white rounded-lg shadow-lg p-6"
            style={{
              // leave some space for header + footer and modal padding
              maxHeight: "calc(100vh - 100px)",
              overflowY: "auto",
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium">PDF Report</h3>
              <button
                aria-label="Close PDF modal"
                className="text-gray-500 hover:text-gray-700"
                onClick={() => setShowPdfModal(false)}
              >
                ✕
              </button>
            </div>

            <Suspense fallback={<div>Loading PDF generator...</div>}>
              <ReportGenerate />
            </Suspense>
          </div>
        </div>
      )}
    </div>
  );
}
