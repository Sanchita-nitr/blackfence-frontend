import React from "react";

const severityClasses = {
  Critical: "bg-[#FF718B] text-white",
  High: "bg-[#FFD3DB] text-white",
  Medium: "bg-[#F5C710] text-white",
  Low: "bg-[#7FE47E] text-white",
};

const AffectedRoutesPage = ({ rows = [] }) => {
  return (
    <div className="page w-[794px] h-[1123px] bg-white mx-auto shadow-md flex flex-col mb-10">
      <div className="flex-1 p-8">
        <h2 className="font-semibold text-[#0D0D0D] text-2xl mb-4">
          Most Affected Routes - Blocked Traffic
        </h2>

        <div className="border rounded-lg overflow-hidden bg-white shadow-sm text-xs">
          <table className="w-full border-collapse">
            <thead className="bg-[#FAFAFA] border-b border-[#FAFAFA] text-[#6B6B6B]">
              <tr>
                <th className="text-left font-semibold px-3 py-2">Route</th>
                <th className="text-left font-semibold px-3 py-2">
                  Total Requests
                </th>
                <th className="text-left font-semibold px-3 py-2">
                  Unique Blocked IPs
                </th>
                <th className="text-left font-semibold px-3 py-2">
                  Average Requests / IP
                </th>
                <th className="text-left font-semibold px-3 py-2">
                  Threat Level
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, idx) => (
                <tr
                  key={idx}
                  className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
                >
                  <td className="px-3 py-2 border-b border-gray-100">
                    {row.vfs_route}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-100">
                    {row.total_requests}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-100">
                    {row.uniqueBlockedIps}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-100">
                    {row.avgReqPerIp}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-100">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold inline-block ${
                        severityClasses[row.threatLevel] ||
                        "bg-gray-300 text-gray-800"
                      }`}
                    >
                      {row.threatLevel}
                    </span>
                  </td>
                </tr>
              ))}

              {rows.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-3 py-4 text-center text-gray-400 border-b border-gray-100"
                  >
                    No data available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* footer */}
      <div className="flex justify-between items-center text-[10px] px-8 py-4">
        <span className="text-[#515151] text-sm font-medium">Confidential</span>
        <span className="text-[#282828] text-lg font-semibold">Page: 03</span>
      </div>
    </div>
  );
};

export default AffectedRoutesPage;
