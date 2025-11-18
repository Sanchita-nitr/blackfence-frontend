import React, { useState } from "react";
import jsonData from "../../components/advertiser.json";

const AssetReuseCard = ({ summary }) => {
  const profileIndex = parseInt(summary);
  const profileData = jsonData.data[profileIndex] || jsonData.data[0] || {};
  const screenShots = profileData?.summary?.screen_shots || [];

  const [currentIndex, setCurrentIndex] = useState(0);
  const totalAds = screenShots.length;

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? totalAds - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === totalAds - 1 ? 0 : prevIndex + 1
    );
  };

  if (screenShots.length === 0) {
    return (
      <div className="p-4 border border-gray-300 rounded-md">
        <p className="text-gray-600">No ad screenshots available.</p>
      </div>
    );
  }

  const currentAd = screenShots[currentIndex];

  return (
    <div className="relative border border-[#BDCCF2] p-4 rounded-md w-full bg-[#EDF3FA5E] shadow-md">
      {/* Top navigation buttons */}
      <div className="absolute top-3 right-4 flex gap-2">
        <button
          className="w-7 h-7 border border-[#4D4D4D] rounded text-[#000] hover:bg-[#1941A8FC] hover:text-white"
          onClick={handlePrev}
        >
          &lt;
        </button>
        <button
          className="w-7 h-7 border border-[#4D4D4D] rounded text-[#000] hover:bg-[#1941A8FC] hover:text-white"
          onClick={handleNext}
        >
          &gt;
        </button>
      </div>

      {/* Title */}
      <h2 className="text-lg font-semibold mb-3 text-[#4D4D4D] p-2">
        Asset Reuse
      </h2>

      {/* Image */}
      <div className="flex justify-center">
        <img
          src={currentAd?.snaps || ""}
          alt={`Ad ${currentIndex + 1}`}
          width={256}
          height={285}
          className="rounded-md shadow-sm"
        />
      </div>

      {/* Ad Count Box */}
      <div className="flex justify-center mt-2">
        <div
          className="text-white text-xs px-4 py-1 rounded shadow text-center w-[126px] h-[23px]"
          style={{
            background: "linear-gradient(to right, #236FD2A1, #1941A8FC)",
          }}
        >
          {currentAd?.count || 0} Ads
        </div>
      </div>
    </div>
  );
};

export default AssetReuseCard;
