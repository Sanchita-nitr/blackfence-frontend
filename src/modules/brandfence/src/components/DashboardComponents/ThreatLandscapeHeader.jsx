import React from "react";
import PeriodDropdown from "../../../../../core/components/PeriodDropdown";

const ThreatLandscapeHeader = ({
  selectedPeriod,
  dropdownOpen,
  onToggleDropdown,
  onSelectPeriod,
  dateRange,
}) => {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold text-gray-900">
          Threat Landscape
        </h2>
        <div className="text-sm text-gray-500">{dateRange}</div>
      </div>

      <PeriodDropdown
        isOpen={dropdownOpen}
        selectedPeriod={selectedPeriod}
        onToggle={onToggleDropdown}
        onSelect={onSelectPeriod}
        onClose={() => onToggleDropdown(false)}
      />
    </div>
  );
};

export default ThreatLandscapeHeader;