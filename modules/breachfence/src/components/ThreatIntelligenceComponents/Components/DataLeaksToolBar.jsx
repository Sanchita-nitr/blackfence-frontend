import React, { useState } from "react";
import { Users, Briefcase, HelpCircle, Building2 } from "lucide-react";

export function DataLeaksToolbar() {
  const [active, setActive] = useState("Employees");

  const tabs = [
    { label: "Employees", icon: <Users size={16} /> },
    { label: "Customers", icon: <Building2 size={16} />, badge: "300 new" },
    { label: "Vendors", icon: <Briefcase size={16} />, badge: "865 new" },
    // { label: "Unknown", icon: <HelpCircle size={16} />, badge: "9k new" },
  ];

  return (
    <div className="flex gap-4 mb-4 border-b">
      {tabs.map((tab) => (
        <button
          key={tab.label}
          onClick={() => setActive(tab.label)}
          className={`relative flex items-center gap-2 py-2 px-3 border-b-2 text-sm font-medium transition-all ${
            active === tab.label
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-600 hover:text-gray-800"
          }`}
        >
          {tab.icon}
          {tab.label}
          {tab.badge && (
            <span
              className={`ml-1 text-xs rounded-full px-2 py-0.5 ${
                active === tab.label
                  ? "bg-blue-50 text-blue-600"
                  : "bg-gray-100 text-gray-500"
              }`}
            >
              {tab.badge}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
