import React from "react";
import clsx from "clsx";
import jsonData from "../../components/advertiser.json";

const levelColors = {
  high: "bg-[#1B59F8]",
  medium: "bg-[#7D9BE8]",
  low: "bg-[#D4E0FF]",
  none: "bg-transparent",
};

const daysOfWeek = ["S", "M", "T", "W", "T", "F", "S"];

const ThreatMonthHeatMap = ({ summary }) => {
  const profileIndex = parseInt(summary);
  const profileData = jsonData.data[profileIndex] || {};

  // Get the array-based response
  const threatArray = profileData?.summary?.date_wise_stats || [];

  // Convert to map for faster lookup
  const statsMap = threatArray.reduce((acc, entry) => {
    acc[entry.date] = entry;
    return acc;
  }, {});

  function getLevelAndCountForDate(date) {
    const entry = statsMap[date];
    const rawLevel = entry?.level?.toLowerCase();

    if (rawLevel === "high" || rawLevel === "medium" || rawLevel === "low") {
      return { level: rawLevel, count: entry.count ?? 0 };
    }
    return { level: "low", count: 0 };
  }

  function generateMonthData(month, year) {
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = Array.from({ length: daysInMonth }, (_, i) => {
      const day = i + 1;
      const date = `${year}-${String(month + 1).padStart(2, "0")}-${String(
        day
      ).padStart(2, "0")}`;
      const { level, count } = getLevelAndCountForDate(date);

      return {
        date,
        display: String(day).padStart(2, "0"),
        level,
        count,
      };
    });

    return {
      name: new Date(year, month, 1).toLocaleString("default", {
        month: "short",
      }),
      year,
      days,
    };
  }

  // Last 3 months (example static data)
  const staticData = [
    generateMonthData(10, 2024), // November 2024
    generateMonthData(11, 2024), // December 2024
    generateMonthData(0, 2025), // January 2025
  ];

  return (
    <div className="border rounded-md p-6 w-full max-w-5xl mx-auto bg-[#EDF3FA5E] shadow-sm border-[#BDCCF2]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-md font-semibold text-[#4D4D4D]">
          Last 3 Month Heat Map
        </h2>
        <div className="flex gap-4 items-center text-xs">
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-[#1B59F8] inline-block" />
            <span className="text-[#606060]">High</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-[#7D9BE8] inline-block" />
            <span className="text-[#606060]">Medium</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-[#D4E0FF] inline-block" />
            <span className="text-[#606060]">Low</span>
          </div>
        </div>
      </div>

      <div className="flex gap-1 justify-between">
        {staticData.map((month, index) => (
          <div
            key={`${month.name}-${month.year}`}
            className={clsx(
              "flex flex-col items-center w-full max-w-[300px]",
              index !== staticData.length - 1 && "border-r-2 border-[#AFC2F2]"
            )}
          >
            <div className="font-semibold text-sm mb-1 text-[#989898]">
              {month.name} {month.year}
            </div>
            <div className="grid grid-cols-7 text-[10px] gap-1">
              {daysOfWeek.map((d) => (
                <div
                  key={d}
                  className="text-center font-semibold text-[#403F3F]"
                >
                  {d}
                </div>
              ))}
              {month.days.map((day) => (
                <div
                  key={day.date}
                  title={`Ads: ${day.count}`}
                  className={clsx(
                    "w-6 h-6 text-[10px] rounded-sm flex items-center justify-center cursor-default",
                    levelColors[day.level]
                  )}
                >
                  {day.display}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ThreatMonthHeatMap;
