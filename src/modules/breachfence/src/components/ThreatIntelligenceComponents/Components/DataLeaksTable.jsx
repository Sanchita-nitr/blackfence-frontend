import React from "react";
import TickIcon from "../Assests/TickIcon.svg";
import DownloadIcon from "../Assests/DownloadIcon.svg";
import { VITE_REACT_URL } from "../../../../../../../config";

const severityColor = {
  CRITICAL: "bg-[#FF718B] text-[#FFFFFF]",
  HIGH: "bg-[#FCB5C3] text-[#000000]",
  MEDIUM: "bg-[#F5C710] text-[#000000]",
  LOW: "bg-[#7FE47E] text-[#000000]",
};

export function DataLeaksTable({
  leaks = [],
  loading = false,
  onSelectLeak,
  selectedIds = [],
  setSelectedIds,
}) {
  const BASE_URL = VITE_REACT_URL;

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

  const toggleSelect = (e, id) => {
    e.stopPropagation();
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((x) => x !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  return (
    <div className="overflow-x-auto rounded-lg border-b border-[#E5E7EB]">
      {loading ? (
        <div className="p-6 text-center text-gray-500">Loading...</div>
      ) : (
        <table className="w-full text-sm">
          <thead className="bg-[#FAFAFA] text-[#6B6B6B] font-medium font-sans">
            <tr>
              <th className="py-3 px-4 text-left"></th>
              <th className="py-3 px-4 text-left">Affected Email/User</th>
              <th className="py-3 px-4 text-left">Leak Type</th>
              <th className="py-3 px-4 text-left">Leak Source</th>
              <th className="py-3 px-4 text-left">Severity</th>
              <th className="py-3 px-4 text-left">Status</th>
              <th className="py-3 px-4 text-left">Date/Time Detected</th>
              <th className="py-3 px-4 text-center">Quick Actions</th>
            </tr>
          </thead>

          <tbody>
            {leaks.length > 0 ? (
              leaks.map((item, i) => (
                <tr
                  key={item.id || i}
                  onClick={() => onSelectLeak(item)}
                  className="border-t hover:bg-gray-50 transition-colors text-[#000000]"
                >
                  <td
                    className="py-2 px-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(item.id)}
                      onChange={(e) => toggleSelect(e, item.id)}
                      className="accent-blue-600 w-[15px] h-[15px]"
                    />
                  </td>

                  <td className="py-3 px-4">
                    {item.emails?.length > 0 ? item.emails.join(", ") : "—"}
                  </td>
                  <td className="py-3 px-4">{item.leak_type || "—"}</td>
                  <td className="py-3 px-4">{item.source || "—"}</td>

                  <td className="py-3 px-4">
                    <span
                      className={`w-fit rounded-[10px] px-2 py-2 flex items-center justify-center text-xs ${severityColor[item.severity] ||
                        "bg-[#7FE47E] text-[#000000]"
                        }`}
                    >
                      {item.severity
                        ? item.severity.charAt(0).toUpperCase() + item.severity.slice(1).toLowerCase()
                        : "—"}
                    </span>
                  </td>

                  <td className="py-3 px-4">{item.status
                        ? item.status.charAt(0).toUpperCase() + item.status.slice(1).toLowerCase()
                        : "—"}</td>
                  <td className="py-3 px-4 text-[#6B6B6B]">
                    {item.created
                      ? new Date(item.created).toLocaleString("en-IN", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })
                      : "—"}
                  </td>

                  <td
                    className="py-3 px-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex justify-center gap-3">
                      {/* <button title="Mark Resolved">
                        <img src={TickIcon} alt="Mark Resolved" />
                      </button> */}
                      <button
                        title="Export Report"
                        onClick={() => handleDownload(item.id)}
                      >
                        <img src={DownloadIcon} alt="Download Report" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" className="py-6 text-center text-gray-500">
                  No leaks found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
