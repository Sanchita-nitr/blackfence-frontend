import React from "react";
import jsonData from "../../components/advertiser.json";

const StatisticsCard = ({ summary }) => {
  const profileIndex = parseInt(summary);
  const profileData = jsonData.data[profileIndex] || jsonData.data[0] || {};

  const totalUrlCount = profileData?.summary?.total_url_count ?? 0;
  const brandCount = profileData?.summary?.brand_count ?? 0;
  const whatsappCount = profileData?.summary?.whats_app_count ?? 0;

  const top5Urls = profileData?.summary?.top_5_urls || [];
  const brands = profileData?.summary?.brands || [];
  const mobile = profileData?.summary?.mobile || [];

  const stats = [
    { label: "URL", value: totalUrlCount, bg: "#E5DFF5", text: "#704ECA" },
    { label: "Brand", value: brandCount, bg: "#D1EADD", text: "#1D854F" },
    { label: "WhatsApp", value: whatsappCount, bg: "#F8E6DB", text: "#AF5720" },
  ];

  return (
    <div className="border border-[#C7D7F5] bg-[#F6F9FF] rounded-xl p-4 w-full max-w-5xl shadow-sm">
      <h2 className="text-md font-semibold mb-4 text-[#1C1C1C]">Statistics</h2>

      <div className="flex gap-2 items-start">
        {/* Stats Section */}
        <div className="grid grid-cols-2 gap-3 min-w-[200px]">
          {stats.slice(0, 2).map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center justify-center bg-white p-2 rounded-xl shadow h-[150px]"
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold"
                style={{ backgroundColor: item.bg, color: item.text }}
              >
                {item.value}
              </div>
              <div className="text-sm text-[#4D4D4D] mt-1">{item.label}</div>
            </div>
          ))}
          {/* WhatsApp - full row */}
          <div className="col-span-2">
            <div className="flex flex-col items-center justify-center bg-white p-2 rounded-xl shadow">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold"
                style={{ backgroundColor: stats[2].bg, color: stats[2].text }}
              >
                {stats[2].value}
              </div>
              <div className="text-sm text-[#4D4D4D] mt-1">
                {stats[2].label}
              </div>
            </div>
          </div>
        </div>

        {/* Top 5 List Section */}
        <div className="flex-1 border border-[#E3E6EE] p-4 rounded-md">
          <h3 className="text-sm font-semibold text-[#1C1C1C] mb-2">
            Top 5 List
          </h3>

          {/* Table Header */}
          <div className="grid grid-cols-3 text-xs font-medium text-[#A7A7A7] mb-2 border-[#E3E6EE]">
            <div className="px-2">URL</div>
            <div className="px-2">Brand</div>
            <div className="px-2">WhatsApp</div>
          </div>

          {/* Table Rows */}
          <div className="grid grid-cols-3">
            {/* URL Column */}
            <div className="flex flex-col gap-1 border-r-2 border-[#D8DEEF] pr-2">
              {top5Urls.map((item, idx) => {
                let hostname = "";

                try {
                  // Decode URL if encoded
                  const decoded = decodeURIComponent(item.urls || "");

                  // Extract nested URL (e.g., inside `u=` param)
                  const nestedUrlMatch = decoded.match(/u=(https?:\/\/[^&]+)/);
                  const targetUrl = nestedUrlMatch
                    ? nestedUrlMatch[1]
                    : decoded;

                  // Parse hostname and remove "www."
                  const urlObj = new URL(targetUrl);
                  hostname = urlObj.hostname.replace(/^www\./, "");
                } catch (error) {
                  hostname = "Invalid URL";
                }

                return (
                  <div
                    key={idx}
                    className="bg-[#EBF1FF] border border-[#B3CAE3] rounded-md px-2 py-1 text-sm text-[#1C1C1C] truncate"
                    title={`Count: ${item.count}`}
                  >
                    {hostname}
                  </div>
                );
              })}
            </div>

            {/* Brand Column */}
            <div className="flex flex-col gap-1 border-r-2 border-[#D8DEEF] px-2">
              {brands.slice(0, 5).map((brand, idx) => (
                <div
                  key={idx}
                  className="bg-[#EBF1FF] border border-[#B3CAE3] rounded-md px-2 py-1 text-sm text-[#1C1C1C] truncate"
                >
                  {brand}
                </div>
              ))}
            </div>

            {/* WhatsApp Column */}
            <div className="flex flex-col gap-1 pl-2">
              {mobile.slice(0, 5).map((number, idx) => (
                <div
                  key={idx}
                  className="bg-[#EBF1FF] border border-[#B3CAE3] rounded-md px-2 py-1 text-sm text-[#1C1C1C] truncate"
                >
                  {number}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsCard;
