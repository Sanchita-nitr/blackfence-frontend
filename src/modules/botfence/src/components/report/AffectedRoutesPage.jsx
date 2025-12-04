import React from "react";

const severityClasses = {
  Critical: "bg-[#FF718B] text-[#FFFFFF]",
  High: "bg-[#FFD3DB] text-[#000000]",
  Medium: "bg-[#F5C710] text-[#000000]",
  Low: "bg-[#7FE47E] text-[#000000]",
};

const AffectedRoutesPage = ({ rows = [] }) => {
  return (
    <div className="page w-[794px] h-[1123px] bg-white mx-auto border shadow-md flex flex-col mb-10">
      <div className="ml-8">
        <span className="w-8 h-8 inline-block bg-[#456CA5] rounded-sm" />
      </div>
      <div className="absolute right-12 h-[1121px] w-[18px] bg-[#456CA5]" />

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
                    {row.route}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-100">
                    {row.total_requests}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-100">
                    {row.unique_blocked_ips}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-100">
                    {row.average_requests_per_ip}
                  </td>
                  <td className="px-3 py-2 border-b border-gray-100">
                    <span
                      className={`px-3 py-1 rounded-lg text-xs font-medium inline-block ${
                        severityClasses[row.threat_level] ||
                        "bg-gray-300 text-gray-800"
                      }`}
                    >
                      {row.threat_level}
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
