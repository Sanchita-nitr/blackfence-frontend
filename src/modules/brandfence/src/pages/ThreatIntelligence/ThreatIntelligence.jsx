import { useState } from "react";
import Navbar from "../../../../../core/components/Navbar";
import Bookmark from "../../components/bookmark/bookmark";
import Indicator from "../../components/indicator/indicator";
import Searchbox from "../../components/inputs/searchbox/searchbox";
import Tab from "../../components/tab/tab";
import facebookIcon from "../../assets/logo.png";
import youtubeIcon from "../../assets/logo.png";
import instagramIcon from "../../assets/logo.png";
import Pagination from "../../components/Pagination";
import AiSummaryComp from "../../components/threatsScreenComp/aiSummaryComp";
import ThreatMonthHeatMap from "../../components/threatsScreenComp/threatMonthHeatMap";
import StatisticsCard from "../../components/threatsScreenComp/statisticsComp";
import jsonData from "../../components/advertiser.json";
import AssetReuseCard from "../../components/threatsScreenComp/screenShotComp";
import Color from "../../assets/colors.png";
import exports from "../../assets/dataLeaksIcons/downloadIcon.svg";
import filter from "../../assets/dataLeaksIcons/filterIcon.svg";

export default function ThreatIntelligenceLayout() {
  const [currentPage, setCurrentPage] = useState(1);
  const [showDetails, setShowDetails] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState(new Set());
  const [selectedProfile, setSelectedProfile] = useState(
    jsonData.data[0]?.advertiser || ""
  );

  const itemsPerPage = 5;
  const totalItems = jsonData.data.reduce(
    (sum, group) => sum + (group.ads?.length || 0),
    0
  );

  // Pagination logic
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const allItems = jsonData.data
    .flatMap((group) =>
      (group.ads || []).map((ad) => ({
        id: ad._id.$oid,
        level: ["high", "medium", "low"][Math.floor(Math.random() * 3)],
        icon: [youtubeIcon, facebookIcon, instagramIcon][
          Math.floor(Math.random() * 3)
        ],
      }))
    )
    .slice(0, totalItems);

  const currentThreats = allItems.slice(startIndex, endIndex);

  const handleGroupThreatClick = () => {
    setShowDetails((prev) => !prev);
    setCurrentPage(1);
  };

  // Selected profile logic
  const selectedProfileIndex = jsonData.data.findIndex(
    (group) => group.advertiser === selectedProfile
  );
  const selectedProfileData =
    jsonData.data[selectedProfileIndex] || jsonData.data[0];

  // Toggle group expansion
  const toggleGroup = (advertiser) => {
    setExpandedGroups((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(advertiser)) newSet.delete(advertiser);
      else newSet.add(advertiser);
      return newSet;
    });
    setSelectedProfile(advertiser);
  };

  return (
    <div className="w-full min-h-screen bg-[#F6F9FF] font-work flex flex-col">
      {/* ✅ Navbar on top */}
      {/* <Navbar /> */}

      {/* Main content below navbar */}
      <div className="flex flex-col gap-3 p-4 mt-2">
        <div className="flex justify-between h-10">
          <Searchbox />
          <div className="flex gap-3 items-center h-10">
            <button
              className="bg-[#8b99dd14] border-[#566de154] border rounded-md py-1 px-2 text-base font-semibold"
              onClick={handleGroupThreatClick}
            >
              Group Threat
            </button>
          </div>
        </div>

        {/* ✅ 50-50 Split Panels */}
        <div
          className="flex flex-1 gap-4"
          style={{ height: "calc(100vh - 180px)" }}
        >
          {/* Left Panel */}
          <div
            className="w-1/2 flex flex-col gap-4 pr-4 overflow-y-auto relative bg-white rounded-lg p-4"
            style={{ borderRight: "1px solid #e0e0e0" }}
          >
            <div className="flex justify-between">
              <div className="flex gap-2 items-center">
                <label className="flex items-center cursor-pointer relative">
                  <input
                    type="checkbox"
                    className="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-[#65558F] checked:bg-[#65558F] checked:border-[#65558F]"
                  />
                  <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3.5 w-3.5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="1"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                </label>
                Selected
              </div>
              <div className="flex gap-2">
                <img src={Color} alt="color-icon" className="w-15 h-8 mt-2" />
                <img src={filter} alt="filter-icon" className="w-15 h-8 mt-2" />
                <img src={exports} alt="export-icon" className="w-15 h-8 mt-2" />
              </div>
            </div>

            {!showDetails ? (
              <>
                {currentThreats.map((threat) => (
                  <ThreatsItem
                    key={threat.id}
                    level={threat.level}
                    icon={threat.icon}
                    description="Unofficial Android app found on apkpure.com"
                  />
                ))}
                <div className="sticky bottom-0 bg-[#F6F9FF] py-2 border rounded-lg">
                  <Pagination
                    currentPage={currentPage}
                    totalItems={totalItems}
                    itemsPerPage={itemsPerPage}
                    onPageChange={setCurrentPage}
                  />
                </div>
              </>
            ) : (
              <div className="space-y-2">
                {jsonData.data.map((group, index) => (
                  <div key={index} className="border rounded-md">
                    <div
                      className="flex items-center justify-between p-2 bg-gray-100 cursor-pointer"
                      onClick={() => toggleGroup(group.advertiser)}
                    >
                      <h3 className="text-lg font-semibold">
                        Threat Actor: {group.advertiser} ({group.ads?.length || 0})
                      </h3>
                      <svg
                        className={`w-5 h-5 transition-transform transform ${
                          expandedGroups.has(group.advertiser) ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>

                    {expandedGroups.has(group.advertiser) && (
                      <div className="p-2 space-y-2">
                        {(group.ads || []).map((item, idx) => {
                          const randomLevel = ["high", "medium", "low"][
                            Math.floor(Math.random() * 3)
                          ];
                          const randomIcon = [
                            youtubeIcon,
                            facebookIcon,
                            instagramIcon,
                          ][Math.floor(Math.random() * 3)];

                          return (
                            <ThreatsItem
                              key={item._id?.$oid || idx}
                              level={randomLevel}
                              date={"20 December 2023 12:54 PM"}
                              description="Unofficial Android app found on apkpure.com"
                              icon={randomIcon}
                            />
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Panel */}
          <div className="w-1/2 bg-[#ffff] p-7 overflow-y-auto rounded-lg">
            {!showDetails && (
              <div className="flex flex-col gap-2">
                <h1 className="text-[#2C2C2C] font-medium text-xl">
                  {selectedProfileData.advertiser || "BRINSmobile"}{" "}
                  <span className="bg-[#cec9da59] rounded-3xl p-2 w-fit text-sm text-[#2C2C2C]">
                    Android app
                  </span>
                </h1>
                <h2 className="text-xs text-[#808080]">
                  Wednesday, December 20, 2023 at 12:54 PM
                </h2>
              </div>
            )}

            {!showDetails ? (
              <div className="bg-[#F7F7F7] p-3 flex flex-col gap-3 max-h-[calc(100vh - 200px)] overflow-y-auto">
                <Tab tabs={["Details", "Summary"]} onChange={() => {}} />

                <div className="app-info flex flex-col gap-6">
                  <div>
                    <h2 className="text-[#565656] text-sm">App Name</h2>
                    <h3 className="text-[#272727] text-base font-medium">
                      {selectedProfileData.advertiser || "BRINSmobile"}
                    </h3>
                  </div>

                  <div>
                    <h2 className="text-[#565656] text-sm">Package Name</h2>
                    <h3 className="text-[#272727] text-base font-medium py-1">
                      customer.brinsmobile.brins.my.com.infoconnect
                    </h3>
                  </div>

                  <div>
                    <h2 className="text-[#565656] text-sm">Download Link</h2>
                    <div className="flex flex-wrap">
                      <div className="uppercase text-[#65558F] bg-[#566de152] underline px-3 rounded-xl border border-[#65558F] w-fit text-sm">
                        {selectedProfileData.ads?.[0]?.ad_url || "url"}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="text-[#565656] text-sm">Indicators</h2>
                  <div className="flex flex-wrap gap-2">
                    <h3 className="border border-[#5D82AC] text-[#272727] text-base font-medium p-2 rounded-md w-fit">
                      Brand Name Misuse
                    </h3>
                    <h3 className="border border-[#5D82AC] text-[#272727] text-base font-medium p-2 rounded-md w-fit">
                      Logo Match
                    </h3>
                    <h3 className="border border-[#5D82AC] text-[#272727] text-base font-medium p-2 rounded-md w-fit">
                      Brand Name Mention in Description
                    </h3>
                  </div>
                </div>

                <div className="bg-[#e4e5e55e] p-3">
                  <h1 className="text-[#272727] text-base font-medium py-2">
                    Source Content
                  </h1>
                  <h2 className="text-[#272727] text-base font-semibold py-2">
                    About {selectedProfileData.advertiser || "BRINSmobile"}
                  </h2>
                  <p className="text-[#616161] text-sm text-justify">
                    {selectedProfileData.summary?.ai_summary ||
                      "BRINSmobile is a BRINS insurance product sales service..."}
                  </p>
                </div>

                <h2 className="text-[#272727] text-base font-semibold py-2">
                  Screenshot
                </h2>
              </div>
            ) : (
              <div className="bg-[#ffff] p-7 overflow-y-auto">
                <div className="mb-6">
                  <AiSummaryComp summary={selectedProfileIndex.toString()} />
                </div>
                <div className="mb-6">
                  <ThreatMonthHeatMap summary={selectedProfileIndex.toString()} />
                </div>
                <div className="mb-6">
                  <StatisticsCard summary={selectedProfileIndex.toString()} />
                </div>
                <div className="mb-6">
                  <AssetReuseCard summary={selectedProfileIndex.toString()} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ✅ Threat item subcomponent
function ThreatsItem({ level, date, description, icon }) {
  const getBorderColor = () => {
    switch (level?.toLowerCase()) {
      case "high":
        return "border-l-4 border-red-500";
      case "medium":
        return "border-l-4 border-yellow-500";
      case "low":
        return "border-l-4 border-green-500";
      default:
        return "border-l-4 border-gray-500";
    }
  };

  return (
    <div
      className={`bg-[#FFFFFF] rounded-md hover:shadow-md p-3 flex gap-3 items-start hover:bg-[#D8D3E4] cursor-pointer ${getBorderColor()}`}
    >
      <div className="inline-flex items-center">
        <input
          type="checkbox"
          className="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-[#65558F] checked:bg-[#65558F] checked:border-[#65558F]"
        />
      </div>
      <div className="w-full flex flex-col gap-2">
        <div className="flex items-center justify-between w-full">
          <div className="flex gap-3">
            <Indicator level={level} />
            <div className="flex gap-2 items-center">
              <span>{date || "20 December 2023"}</span>
              <span className="bg-[#65558F] rounded-full w-2 h-2" />
              <span>{date ? date.split(" ")[3] : "12:54 PM"}</span>
              <img src={icon} alt="threat icon" className="w-5 h-5 ml-2" />
            </div>
          </div>
          <div className="flex items-center gap-3 w-fit">
            <Bookmark isBookmarked />
            <svg
              className="w-5 h-5 cursor-pointer"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 5v.01M12 12v.01M12 19v.01"
              />
            </svg>
          </div>
        </div>
        <p>
          <span className="font-bold">{level} </span>
          <span>{description}</span>
        </p>
      </div>
    </div>
  );
}
