import React from "react";

const TopCountriesPage = ({ countries }) => {
  return (
    <div className="page w-[794px] bg-white mx-auto shadow-md flex flex-col">
      <div className="flex-1 p-8 space-y-5">
        <h2 className="font-semibold text-[#0D0D0D] text-2xl mb-4">
          Top Countries - Blocked Bot Traffic
        </h2>

        {/* Map placeholder */}
        <div className="w-full h-64 border rounded-lg bg-blue-700 flex items-center justify-center text-sm text-white mb-4">
          World Map Illustration
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs">
          {countries.map((c) => (
            <div key={c.rank} className="border rounded-lg p-3 space-y-3">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px]">
                  {/* {c.rank} */}
                </span>
                <span className="font-semibold text-[#0D0D0D]">
                  {c.country_name}
                </span>
              </div>
              <p className="text-[#6B6B6B]">
                Total Requests:{" "}
                <span className="text-[#282828]">
                  {c.total_blocked_requests}
                </span>
              </p>
              <p className="text-[#6B6B6B]">
                Unique Blocked IPs:{" "}
                <span className="text-[#282828]">{c.unique_blocked_ips}</span>
              </p>
              <p className="text-[#6B6B6B]">
                Average Requests:{" "}
                <span className="text-[#282828]">{c.avg_requests_per_ip}</span>
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center text-[10px] px-8 py-4">
        <span className="text-[#515151] text-sm font-medium">Confidential</span>
        <span className="text-[#282828] text-lg font-semibold">Page: 05</span>
      </div>
    </div>
  );
};

export default TopCountriesPage;
