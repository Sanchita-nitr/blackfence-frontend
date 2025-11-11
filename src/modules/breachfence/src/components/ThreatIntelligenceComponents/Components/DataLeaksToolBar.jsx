import React, { useState, useEffect } from "react";
import UserRectangleIcon from "../Assests/UserRectangle.svg";
import VectorIcon from "../Assests/Vector.svg";
import Storefront from "../Assests/Storefront.svg";

export function DataLeaksToolbar({ activeType, onTypeChange, onFilterReset }) {
  const tabs = [
    { label: "Employees", type: "EMPLOYEE", icon: UserRectangleIcon },
    { label: "Customers", type: "CUSTOMER", icon: VectorIcon },
    { label: "Vendors", type: "VENDOR", icon: Storefront },
  ];

  const [active, setActive] = useState(activeType);

  useEffect(() => {
    setActive(activeType);
  }, [activeType]);

  const blueFilter =
    "invert(41%) sepia(89%) saturate(7484%) hue-rotate(205deg) brightness(99%) contrast(96%)"; // #1E64C8
  const grayFilter =
    "invert(46%) sepia(0%) saturate(0%) hue-rotate(153deg) brightness(92%) contrast(88%)"; // #6B6B6B

  const handleTabChange = (type) => {
    setActive(type);
    onTypeChange(type);
    
    // Reset filters when switching tabs
    if (onFilterReset) {
      onFilterReset();
    }
  };

  return (
    <div className="flex gap-4 mb-4">
      {tabs.map((tab) => (
        <button
          key={tab.label}
          onClick={() => handleTabChange(tab.type)}
          className={`relative flex items-center gap-2 py-2 px-3 border-b-2 text-sm font-medium transition-all duration-200 ${
            active === tab.type
              ? "border-[#1E64C8] text-[#1E64C8]"
              : "border-transparent text-[#434343] hover:text-gray-800"
          }`}
        >
          <img
            src={tab.icon}
            alt={tab.label}
            className="w-5 h-5 transition-all"
            style={{
              filter: active === tab.type ? blueFilter : grayFilter,
            }}
          />
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  );
}