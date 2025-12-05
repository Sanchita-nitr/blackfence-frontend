import React from "react";
import MapComp from "./MapComp";

const TopCountriesPage = ({ countries }) => {
  const getFlagEmoji = (countryCode = "") => {
    const code = countryCode.toUpperCase();
    if (code.length !== 2) return "🏳️";

    const OFFSET = 127397; // Unicode offset for regional indicator symbols
    return String.fromCodePoint(
      ...code.split("").map((char) => char.charCodeAt(0) + OFFSET)
    );
  };
  return (
    <div className="page w-[794px] bg-white mx-auto border shadow-md flex flex-col">
      <div className="ml-8">
        <span className="w-8 h-8 inline-block bg-[#456CA5] rounded-sm" />
      </div>
      <div className="flex-1 p-8 space-y-5">
        <h2 className="font-semibold text-[#0D0D0D] text-2xl mb-4">
          Top Countries - Blocked Bot Traffic
        </h2>

        {/* Map placeholder */}
        <MapComp countries={countries} />
        {/* <div className="w-full h-64 border rounded-lg bg-blue-700 flex items-center justify-center text-sm text-white mb-4">
          World Map Illustration
        </div> */}

        <div className="grid grid-cols-3 gap-4 text-xs">
          {countries?.map((c, i) => (
            <div key={`${c.country_code}-${i}`} className=" p-3 space-y-2">
              <div className="flex items-center gap-2">
                {/* <span className="w-3 h-3 bg-[#205CB3] rounded-sm"></span> */}
                <span className="font-semibold text-[#0D0D0D] flex items-center gap-1">
                  {i + 1}.<span>{getFlagEmoji(c.country_code)}</span>
                </span>

                <span className="font-medium text-[#0D0D0D]">
                  {c.country_name}
                </span>
              </div>

              <div className="space-y-1">
                <p className="text-[#6B6B6B]">
                  Total Requests:{" "}
                  <span className="text-[#282828] font-medium">
                    {c.total_blocked_requests}
                  </span>
                </p>
                <p className="text-[#6B6B6B]">
                  Unique Blocked IPs:{" "}
                  <span className="text-[#282828] font-medium">
                    {c.unique_blocked_ips}
                  </span>
                </p>
                <p className="text-[#6B6B6B]">
                  Average Requests:{" "}
                  <span className="text-[#282828] font-medium">
                    {c.avg_requests_per_ip}
                  </span>
                </p>
              </div>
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
