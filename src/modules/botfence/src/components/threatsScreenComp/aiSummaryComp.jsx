import React from "react";
import AiSummaryIcon from "../../assets/threatsScreenIcons/aiSummaryIcon.svg";
import InstaIcon from "../../assets/threatsScreenIcons/instaIcon.svg";
import FbIcon from "../../assets/threatsScreenIcons/fbIcon.svg";
import TwitterIcon from "../../assets/threatsScreenIcons/twitterIcon.svg";
import YouTubeIcon from "../../assets/threatsScreenIcons/youTubeIcon.svg";
import jsonData from "../../components/advertiser.json";

const AiSummaryComp = ({ summary }) => {
  const profileIndex = parseInt(summary);
  const profileData = jsonData.data[profileIndex] || jsonData.data[0] || {};

  return (
    <div className="p-4 rounded-md border bg-[#EDF3FA5E] text-sm border-[#BDCCF2] w-full max-w-full">
      {/* Top section */}
      <div className="flex justify-between items-start flex-wrap gap-4">
        {/* Left part */}
        <div className="flex flex-col gap-1">
          <h2 className="text-base font-semibold text-[#191919] mb-1">
            {profileData.advertiser || "BRINSmobile"}
          </h2>
          <a href="#" className="text-[#1B4BC6] text-sm mb-1">
            {profileData.ads?.[0]?.category || "Unknown Category"}
          </a>
          <div className="text-sm text-[#333333] mb-1">
            {profileData.ads?.[0]?.library_id || "Unknown ID"}
          </div>
          <div className="mt-1 inline-block px-6 py-2 text-sm font-medium bg-[#EBEFF3] text-[#3F5EAD] rounded-full w-fit">
            Business Account
          </div>
        </div>

        {/* Right part */}
        <div className="flex flex-col items-end gap-2 min-w-[200px]">
          <a href="#" className="text-[#1B4BC6] text-sm underline">
            Visual Insights
          </a>

          {/* Statistics Box */}
          <div className="bg-[#EDF3FA5E] p-4 rounded-md shadow-md w-full">
            <div className="text-[12px] font-medium text-[#555555] mb-2">
              Statistics
            </div>
            <div className="flex items-center justify-between gap-3">
              {/* Count */}
              <div className="flex items-baseline gap-1 bg-white px-4 py-2 rounded shadow">
                <span className="text-[32px] font-bold text-[#1A1A1A]">
                  {profileData.summary?.total_ads || "0"}
                </span>
                <span className="text-[16px] text-[#555555]">Ad’s</span>
              </div>

              {/* Icons */}
              <div className="flex items-center gap-2 bg-white px-4 py-2 rounded shadow">
                <img src={YouTubeIcon} alt="YouTube Icon" />
                <img src={TwitterIcon} alt="Twitter Icon" />
                <img src={FbIcon} alt="Facebook Icon" />
                <img src={InstaIcon} alt="Instagram Icon" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Summary */}
      <div className="mt-4 p-3 rounded-md bg-gradient-to-r from-[#F4BDE0] to-[#85A7FF] shadow-md items-start">
        <img src={AiSummaryIcon} alt="AI Summary Icon" className="mb-2" />
        <p className="text-black text-xs leading-relaxed">
          {profileData.summary?.ai_summary || "No summary available."}
        </p>
      </div>
    </div>
  );
};

export default AiSummaryComp;
