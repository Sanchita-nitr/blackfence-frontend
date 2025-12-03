import React from "react";

const SeverityPill = ({ label }) => {
  const base = "px-3 py-1 rounded-lg text-xs font-medium inline-block";
  const colorMap = {
    CRITICAL: "bg-[#FF718B] text-[#FFFFFF]",
    HIGH: "bg-[#FFD3DB] text-[#000000]",
    MEDIUM: "bg-[#F5C710] text-[#000000]",
    LOW: "bg-[#7FE47E] text-[#000000]",
  };

  return (
    <span className={`${base} ${colorMap[label] || "bg-gray-400"}`}>
      {label}
    </span>
  );
};

export default SeverityPill;
