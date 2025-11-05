import React from 'react';

/* ---------- Period Button Component ---------- */
const PeriodButton = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
      active
        ? "bg-blue-600 text-white rounded-2"
        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
    }`}
  >
    {label}
  </button>
);

/* ---------- Period Filter Component ---------- */
const PeriodFilter = ({ 
  periods = ["7 days", "3 Months", "12 Months"], 
  activePeriod, 
  onPeriodChange,
  className = ""
}) => {
  return (
    <div className={`flex gap-2 border-2 bg-[#F5F5F5] px-2 py-1 ${className}`}>
      {periods.map((period) => (
        <PeriodButton
          key={period}
          label={period}
          active={activePeriod === period}
          onClick={() => onPeriodChange(period)}
        />
      ))}
    </div>
  );
};

export default PeriodFilter;
export { PeriodButton };