import React from "react";
import TickIcon from "../Assests/TickIcon.svg";
import DownloadIcon from "../Assests/DownloadIcon.svg";

const severityColor = {
  CRITICAL: "bg-[#FF718B] text-white",
  HIGH: "bg-[#FCB5C3] text-gray-800",
  MEDIUM: "bg-[#F5C710] text-gray-800",
  LOW: "bg-green-400 text-gray-800",
};

export function DataLeaksTable({ leaks = [], loading = false, onSelectLeak }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-100">
      {loading ? (
        <div className="p-6 text-center text-gray-500">Loading...</div>
      ) : (
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="py-3 px-4 text-left">
                <input type="checkbox" className="accent-blue-600" />
              </th>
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
                  className="border-t hover:bg-gray-50 transition-colors"
                >
                  {/* Checkbox */}
                  <td className="py-3 px-4">
                    <input type="checkbox" className="accent-blue-600" />
                  </td>

                  {/* Affected Email/User */}
                  <td className="py-3 px-4">
                    {item.emails?.length > 0 ? item.emails.join(", ") : "—"}
                  </td>

                  {/* Leak Type */}
                  <td className="py-3 px-4">{item.leak_type || "—"}</td>

                  {/* Leak Source */}
                  <td className="py-3 px-4 text-blue-600 truncate">
                    {item.source || "—"}
                  </td>

                  {/* Severity */}
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        severityColor[item.severity] ||
                        "bg-[#7FE47E] text-white"
                      }`}
                    >
                      {item.severity || "—"}
                    </span>
                  </td>

                  {/* Status */}
                  <td className="py-3 px-4 text-gray-700">
                    {item.status || "—"}
                  </td>

                  {/* Date */}
                  <td className="py-3 px-4 text-gray-700">
                    {item.created
                      ? new Date(item.created).toLocaleString("en-IN", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })
                      : "—"}
                  </td>

                  {/* Quick Actions */}
                  <td className="py-3 px-4">
                    <div className="flex justify-center gap-3">
                      <button className="">
                        <img
                          src={TickIcon}
                          alt="Mark Resolved"
                          className=""
                          title="Mark Resolved"
                        />
                      </button>
                      <button className="">
                        <img
                          src={DownloadIcon}
                          alt="Download Report"
                          className=""
                          title="Export Report"
                        />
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
