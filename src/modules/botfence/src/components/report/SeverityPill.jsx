import React from "react";

const SeverityPill = ({ label }) => {
  const base =
    "px-3 py-1 rounded-full text-xs font-semibold inline-block text-white";
  const colorMap = {
    Critical: "bg-[#FF718B] text-white",
    High: "bg-[#FFD3DB] text-white",
    Medium: "bg-[#F5C710] text-white",
    Low: "bg-[#7FE47E] text-white",
  };

  return (
    <span className={`${base} ${colorMap[label] || "bg-gray-400"}`}>
      {label}
    </span>
  );
};

export default SeverityPill;
