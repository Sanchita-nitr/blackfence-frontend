import React, { useState, useEffect } from "react";
import { Users, Briefcase, Building2 } from "lucide-react";

export function DataLeaksToolbar({ activeType, onTypeChange }) {
  const tabs = [
    { label: "Employees", type: "EMPLOYEE", icon: <Users size={16} /> },
    { label: "Customers", type: "CUSTOMER", icon: <Building2 size={16} /> },
    { label: "Vendors", type: "VENDOR", icon: <Briefcase size={16} /> },
  ];

  const [active, setActive] = useState(activeType);

  useEffect(() => {
    setActive(activeType);
  }, [activeType]);

  return (
    <div className="flex gap-4 mb-4 border-b">
      {tabs.map((tab) => (
        <button
          key={tab.label}
          onClick={() => {
            setActive(tab.type);
            onTypeChange(tab.type);
          }}
          className={`relative flex items-center gap-2 py-2 px-3 border-b-2 text-sm font-medium transition-all ${
            active === tab.type
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-gray-600 hover:text-gray-800"
          }`}
        >
          {tab.icon}
          {tab.label}
        </button>
      ))}
    </div>
  );
}
