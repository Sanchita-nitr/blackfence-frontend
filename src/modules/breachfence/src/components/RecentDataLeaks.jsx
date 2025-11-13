import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
} from "@tanstack/react-table";
import { Search } from "lucide-react";
import TickIcon from "./ThreatIntelligenceComponents/Assests/TickIcon.svg";
import DownloadIcon from "./ThreatIntelligenceComponents/Assests/DownloadIcon.svg";
import InfoTooltip from "../../../../core/components/InfoTip";
import { VITE_REACT_URL } from "../../../../../config";

const BASE_URL = VITE_REACT_URL;
const API_URL = `${BASE_URL}breachfence/api/v1/dashboard/get-recent-data-leaks`;

const fetchLeaksData = async (searchValue = "") => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ search: searchValue }),
    });

    if (!response.ok) throw new Error(`Error ${response.status}`);
    const data = await response.json();
    return data?.data?.results || [];
  } catch (error) {
    console.error("API Error:", error);
    throw new Error(error.message || "Failed to fetch leaks data.");
  }
};

function RecentDataLeaks() {
  const [leaksData, setLeaksData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const debounce = (fn, delay) => {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  };

  const getLeaks = useCallback(async (searchValue = "") => {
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
  }, []);

  useEffect(() => {
    getLeaks();
  }, [getLeaks]);

  const debouncedSearch = useCallback(
    debounce((value) => {
      getLeaks(value);
    }, 500),
    [getLeaks]
  );

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    debouncedSearch(value);
  };

  const handleDownload = async (id) => {
    try {
      const response = await fetch(`${BASE_URL}breachfence/api/v1/data-leaks/get-export-data`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: [id] }),
      });

      if (!response.ok) throw new Error("Failed to download file");
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `leak-${id}.xlsx`;
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
      alert("Failed to download report.");
    }
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case "CRITICAL":
        return "bg-[#FF718B] text-white";
      case "HIGH":
        return "bg-[#FCB5C3] text-gray-800";
      case "MEDIUM":
        return "bg-[#F5C710] text-gray-800";
      case "LOW":
        return "bg-green-400 text-gray-800";
      default:
        return "bg-[#7FE47E] text-white";
    }
  };

  const columns = useMemo(
    () => [
      {
        header: "Affected Email",
        accessorKey: "email",
        cell: (info) => {
          const emails = info.getValue();
          if (Array.isArray(emails) && emails.length > 0) {
            return (
              <div className="flex flex-col">
                {emails.map((email, idx) => (
                  <span key={idx}>{email}</span>
                ))}
              </div>
            );
          }
          return "N/A";
        },
      },
      {
        header: "Leak Type",
        accessorKey: "leak_type",
        cell: (info) =>
          (info.getValue() || "N/A").toLowerCase().replace(/[^a-z0-9\s]/g, ""),
      },
      {
        header: "Leak Source",
        accessorKey: "leak_source",
        cell: (info) => info.getValue() || "N/A",
      },
      {
        header: "Severity",
        accessorKey: "severity",
        cell: (info) => (
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(
              info.getValue()
            )}`}
          >
            {info.getValue()}
          </span>
        ),
      },
      {
        header: "Detected On",
        accessorKey: "detected_on",
        cell: (info) => info.getValue() || "N/A",
      },
      {
        header: "Quick Actions",
        cell: (info) => {
          // console.log(info,'info');
          const item = info.row.original;
          return (
            <div className="flex justify-center">
              {/* <button title="Mark Resolved">
                <img src={TickIcon} alt="Mark Resolved" />
              </button> */}
              <div> </div>
              <button
                title="Export Report"
                onClick={() => handleDownload(item.doc_id)}
              >
                <img src={DownloadIcon} alt="Download Report" />
              </button>
            </div>
          );
        },
      },
    ],
    [handleDownload]
  );

  const table = useReactTable({
    data: leaksData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 font-inter border-2">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-1">
          <h2 className="text-lg font-semibold text-gray-800">
            Recent Data Leaks
          </h2>
          <InfoTooltip text="Quick view of your organisation's most urgent and critical data leaks." />
        </div>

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
      <div className="w-full border border-gray-200 rounded-lg overflow-hidden">
        <div className="max-h-[400px] overflow-y-auto">
          <table className="w-full text-sm border-collapse table-fixed">
            <thead className="bg-[#E5E7EB] border-b border-gray-200 text-[#6B6B6B] sticky top-0 z-10">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="text-left py-3 px-6 min-w-[160px] whitespace-nowrap"
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>

            <tbody className="text-[#000000]">
              {isLoading ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="text-center py-6 text-gray-500"
                  >
                    Fetching data...
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="text-center py-6 text-red-500"
                  >
                    {error}
                  </td>
                </tr>
              ) : leaksData.length === 0 ? (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="text-center py-6 text-gray-500"
                  >
                    {searchTerm
                      ? "No results found for your search."
                      : "No recent data leaks found."}
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className="py-3 px-4 min-w-[160px] whitespace-nowrap"
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default RecentDataLeaks;
