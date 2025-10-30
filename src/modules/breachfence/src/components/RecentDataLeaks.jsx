import React, { useState, useEffect, useCallback } from "react";
import { Shield, Download, Info, Search } from "lucide-react";
import TickIcon from "./ThreatIntelligenceComponents/Assests/TickIcon.svg"
import DownloadIcon from "./ThreatIntelligenceComponents/Assests/DownloadIcon.svg"

// const BASE_URL = import.meta.env.VITE_REACT_URL;
const BASE_URL = "https://blackfence.test.saptanglabs.com/api/";

// --- API Endpoint ---
const API_URL = `${BASE_URL}v1/dashboard/get-recent-data-leaks`;

// --- Function to fetch data using the POST Method ---
const fetchLeaksData = async (searchValue = "") => {
  const requestOptions = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ search: searchValue }),
  };

  try {
    const response = await fetch(API_URL, requestOptions);

    if (!response.ok) {
      let errorDetails = `HTTP error! Status: ${response.status}`;
      try {
        const errorBody = await response.json();
        errorDetails += `. Server Message: ${
          errorBody.message || JSON.stringify(errorBody)
        }`;
      } catch {}
      throw new Error(errorDetails);
    }

    const data = await response.json();
    return data?.data?.results || [];
  } catch (error) {
    console.error("Error fetching data from API (POST):", error);
    throw new Error(error.message || "Failed to retrieve data.");
  }
};

function RecentDataLeaks() {
  const [leaksData, setLeaksData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // --- Debounce function ---
  const debounce = (fn, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  };

  // --- Fetch function (wrapped with useCallback) ---
  const getLeaks = useCallback(
    async (searchValue = "") => {
      setIsLoading(true);
      try {
        const data = await fetchLeaksData(searchValue);
        setLeaksData(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    },
    [] // no deps
  );

  // --- Initial data load ---
  useEffect(() => {
    getLeaks();
  }, [getLeaks]);

  // --- Debounced search call ---
  const debouncedSearch = useCallback(
    debounce((value) => {
      getLeaks(value);
    }, 500),
    [getLeaks]
  );

  // --- Handle search input ---
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    debouncedSearch(value);
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "CRITICAL":
        return "bg-[#FF718B] text-white rounded-[10px] p-2";
      case "HIGH":
        return "bg-[#FCB5C3] text-gray-800 rounded-[10px] p-2";
      case "MEDIUM":
        return "bg-[#F5C710] text-gray-800 rounded-[10px] p-2";
      case "LOW":
        return "bg-green-400 text-gray-800 rounded-[10px] p-2";
      default:
        return "bg-[#7FE47E] text-white rounded-[10px] p-2";
    }
  };

  // --- Table content rendering ---
  let tableContent;
  if (isLoading) {
    tableContent = (
      <tr>
        <td colSpan="6" className="text-center py-6 text-gray-500">
          <div className="flex justify-center items-center gap-2">
            <svg
              className="animate-spin h-5 w-5 text-blue-500"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            Fetching data...
          </div>
        </td>
      </tr>
    );
  } else if (error) {
    tableContent = (
      <tr>
        <td colSpan="6" className="text-center py-6 text-red-600 font-medium">
          Error: {error}
        </td>
      </tr>
    );
  } else if (leaksData.length === 0) {
    tableContent = (
      <tr>
        <td colSpan="6" className="text-center py-6 text-gray-500">
          {searchTerm
            ? "No results found for your search."
            : "No recent data leaks found. All clear!"}
        </td>
      </tr>
    );
  } else {
    tableContent = leaksData.map((leak, index) => (
      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 text-[#000000] ">
        <td className="py-3 px-4 text-[#000000] font-medium">{leak?.email || "N/A"}</td>
        <td className="py-3 px-4 text-[#000000]">{leak?.leak_type || "N/A"}</td>
        <td className="py-3 px-4 text-[#000000]">
          {leak?.leak_source || "N/A"}
        </td>
        <td className="py-3 px-4">
          <span
            className={`px-3 py-1 rounded-full text-xs text-[#000000] font-medium ${getSeverityColor(
              leak.severity
            )}`}
          >
            {leak.severity}
          </span>
        </td>
        <td className="py-3 px-4 text-gray-600">
          {leak?.detected_on || "N/A"}
        </td>
        <td className="py-3 px-4">
          <div className="flex items-center gap-2">
          
 <button title="Mark Resolved">
                        <img src={TickIcon} alt="Mark Resolved" />
                      </button>

            <button
                                   title="Export Report"
                                  //  onClick={() => handleDownload(item.id)}
                                 >
                                   <img src={DownloadIcon} alt="Download Report" />
                                 </button>
          </div>
        </td>
      </tr>
    ));
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mt-6 font-inter">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold text-gray-800">
            Recent Data Leaks
          </h2>
          <Info className="w-4 h-4 text-blue-500" />
        </div>

        {/* Search Input */}
        <div className="relative w-96">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="w-4 h-4 text-gray-400" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearchChange}
            placeholder="Search by email, source, or severity"
            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#E5E7EB] border-b border-gray-200 text-[#6B6B6B]">
              <th className="text-left py-3 px-4">
                Affected email
              </th>
              <th className="text-left py-3 px-4">
                Leak Type
              </th>
              <th className="text-left py-3 px-4">
                Leak Source
              </th>
              <th className="text-left py-3 px-4">
                Severity
              </th>
              <th className="text-left py-3 px-4">
                Detected on
              </th>
              <th className="text-left py-3 px-4">
                Quick Actions
              </th>
            </tr>
          </thead>
          <tbody>{tableContent}</tbody>
        </table>
      </div>
    </div>
  );
}

export default RecentDataLeaks;
