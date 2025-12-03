import React from "react";

import twitterLogo from "../../../../../assets/twitter.png";
import instagramLogo from "../../../../../assets/Instagram.png";
import FbLogo from "../../../../../assets/FBS.png";
import adsLogo from "../../../../../assets/ads.png";
import apkLogo from "../../../../../assets/apks.png";

const platformLogoMap = {
  twitter: twitterLogo,
  "twitter/x": twitterLogo,
  instagram: instagramLogo,
  facebook: FbLogo,
  advertisements: adsLogo,
  apk: apkLogo,
};

const fallbackEmojis = {
  twitter: "Bird",
  instagram: "Camera",
  telegram: "Airplane",
  "document leaks": "Page",
  ads: "Megaphone",
  android: "Robot",
  url: "Link",
  domain: "Globe",
  "financial fraud": "Credit Card",
  scribd: "Pen",
};

const ThreatLandscapeSourceGrid = ({ data = [] }) => {
  const platformCount = data.length;

  return (
    <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 w-full h-full flex flex-col overflow-hidden">
      <div className="flex items-center justify-between mb-2 flex-shrink-0">
        <h3 className="text-xs font-semibold text-gray-700 truncate">
          Threats by Source
        </h3>
      </div>

      <div className="text-xs text-gray-600 mb-2 flex-shrink-0">
        <h3 className="text-xs font-semibold text-gray-700">
          Total Platforms: <span className="font-bold text-green-500">{platformCount}</span>
        </h3>
      </div>

      <div className="overflow-y-auto overflow-x-hidden flex-1 min-h-0">
        {data.length === 0 ? (
          <p className="text-center text-gray-500 text-xs py-4">
            No platform data available
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-2">
            {data.map((platform, i) => {
              const count = platform.critical + platform.high + platform.medium + platform.low;
              const platformKey = platform.platform.toLowerCase();
              const logoSrc = platformLogoMap[platformKey];
              const fallbackEmoji = fallbackEmojis[platformKey] || "Chart";

              return (
                <div
                  key={i}
                  className="bg-white border border-gray-200 rounded-lg p-1 p-3 hover:shadow-md transition cursor-default text-center"
                >
                  <div className="w-10 h-10 mx-auto rounded-full bg-gray-50 flex items-center justify-center overflow-hidden border border-gray-200 mb-2">
                    {logoSrc ? (
                      <img
                        src={logoSrc}
                        alt={platform.platform}
                        className="w-6 h-6 object-contain"
                        onError={(e) => {
                          e.target.style.display = "none";
                          e.target.nextSibling.style.display = "flex";
                        }}
                      />
                    ) : null}
                    <div className={`text-2xl ${logoSrc ? "hidden" : "flex"} items-center justify-center w-full h-full`}>
                      {fallbackEmoji}
                    </div>
                  </div>

                  <div className="text-lg font-bold text-gray-900">
                    {count.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-gray-600 truncate px-1">
                    {platform.platform}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ThreatLandscapeSourceGrid;