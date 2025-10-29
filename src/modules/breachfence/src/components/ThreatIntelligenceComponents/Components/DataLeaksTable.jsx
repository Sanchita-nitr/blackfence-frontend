import React from "react";
import TickIcon from "../Assests/TickIcon.svg";
import DownloadIcon from "../Assests/DownloadIcon.svg";

const severityColor = {
  CRITICAL: "bg-[#FF718B] text-[#FFFFFF]",
  HIGH: "bg-[#FCB5C3] text-[#000000]",
  MEDIUM: "bg-[#F5C710] text-[#000000]",
  LOW: "bg-[#7FE47E] text-[#000000]",
};

export function DataLeaksTable({ leaks = [], loading = false, onSelectLeak }) {
  // Download handler
  const handleDownload = async (id) => {
    try {
      const response = await fetch(
        "https://blackfence.test.saptanglabs.com/api/v1/data-leaks/get-export-data",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ ids: [id] }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to download file");
      }

      // Convert response to Blob (binary data)
      const blob = await response.blob();

      // Create temporary download link
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;

      // Optional: filename from response headers or default
      const disposition = response.headers.get("Content-Disposition");
      const filenameMatch = disposition?.match(/filename="?(.+)"?/);
      const filename = filenameMatch
        ? filenameMatch[1]
        : `leak-report-${id}.xlsx`;

      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
      alert("Failed to download report. Please try again.");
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
                  {/* Checkbox */}
                  <td className="py-3 px-4">
                    <input
                      type="checkbox"
                      className="accent-blue-600 w-[20px] h-[20px]"
                    />
                  </td>

                  {/* Affected Email/User */}
                  <td className="py-3 px-4">
                    {item.emails?.length > 0 ? item.emails.join(", ") : "—"}
                  </td>
                  {/* Leak Type */}
                  <td className="py-3 px-4">{item.leak_type || "—"}</td>
                  {/* Leak Source */}
                  <td className="py-3 px-4">{item.source || "—"}</td>

                  {/* Severity */}
                  <td className="py-3 px-4">
                    <span
                      className={`w-[64px] h-[33px] rounded-[10px] p-2 flex items-center justify-center ${
                        severityColor[item.severity] ||
                        "bg-[#7FE47E] text-[#000000]"
                      }`}
                    >
                      {item.severity || "—"}
                    </span>
                  </td>

                  <td className="py-3 px-4">{item.status || "—"}</td>
                  <td className="py-3 px-4 text-[#6B6B6B]">
                    {item.created
                      ? new Date(item.created).toLocaleString("en-IN", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })
                      : "—"}
                  </td>

                  <td className="py-3 px-4">
                    <div
                      className="flex justify-center gap-3"
                      onClick={(e) => e.stopPropagation()} // prevent row click
                    >
                      <button title="Mark Resolved">
                        <img src={TickIcon} alt="Mark Resolved" />
                      </button>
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
