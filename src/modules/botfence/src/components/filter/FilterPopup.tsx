import React, { useState } from 'react';
import { X, Calendar, Clock } from 'lucide-react';

interface FilterPopupProps {
  onClose: () => void;
  onApply: (filters: FilterData) => void;
}

interface FilterData {
  blockingTypes: {
    type1: boolean; // 30 Days blocking
    type2: boolean; // 7 Days blocking
    type3: boolean; // Permanent blocking
  };
  dateRange: {
    from: string;
    to: string;
  };
  selectedTime: string;
  timePeriod: string;
  rulesTriggered: {
    appointmentApplicationChecker: boolean;
    calendarChecking: boolean;
    applicantsChecker: boolean;
    loginChecker: boolean;
    multiRouteApplicationAccess: boolean;
    multiRouteSlotAvailabilityChecker: boolean;
    multiRouteLogin: boolean;
    maliciousUserAgent: boolean;
  };
  countries: {
    india: boolean;
    unitedStates: boolean;
    france: boolean;
    china: boolean;
    unitedKingdom: boolean;
  };
}

const FilterPopup: React.FC<FilterPopupProps> = ({ onClose, onApply }) => {
  const [blockingTypes, setBlockingTypes] = useState({
    type1: false,
    type2: false,
    type3: false
  });

  const [dateRange, setDateRange] = useState({
    from: '',
    to: ''
  });

  const [selectedTime, setSelectedTime] = useState('');
  const [timePeriod, setTimePeriod] = useState('AM');

  const [rulesTriggered, setRulesTriggered] = useState({
    appointmentApplicationChecker: false,
    calendarChecking: false,
    applicantsChecker: false,
    loginChecker: false,
    multiRouteApplicationAccess: false,
    multiRouteSlotAvailabilityChecker: false,
    multiRouteLogin: false,
    maliciousUserAgent: false
  });

  const [countries, setCountries] = useState({
    india: false,
    unitedStates: false,
    france: false,
    china: false,
    unitedKingdom: false
  });

  // Handlers
  const handleBlockingTypeChange = (type: keyof typeof blockingTypes) => {
    setBlockingTypes(prev => ({ ...prev, [type]: !prev[type] }));
  };

  const handleRuleChange = (rule: keyof typeof rulesTriggered) => {
    setRulesTriggered(prev => ({ ...prev, [rule]: !prev[rule] }));
  };

  const handleCountryChange = (country: keyof typeof countries) => {
    setCountries(prev => ({ ...prev, [country]: !prev[country] }));
  };

  const selectAllBlockingTypes = () => {
    const allSelected = Object.values(blockingTypes).every(v => v);
    setBlockingTypes({
      type1: !allSelected,
      type2: !allSelected,
      type3: !allSelected
    });
  };

  const selectAllRules = () => {
    const allSelected = Object.values(rulesTriggered).every(v => v);
    const newState = Object.keys(rulesTriggered).reduce((acc, key) => {
      acc[key as keyof typeof rulesTriggered] = !allSelected;
      return acc;
    }, {} as typeof rulesTriggered);
    setRulesTriggered(newState);
  };

  const selectAllCountries = () => {
    const allSelected = Object.values(countries).every(v => v);
    setCountries({
      india: !allSelected,
      unitedStates: !allSelected,
      france: !allSelected,
      china: !allSelected,
      unitedKingdom: !allSelected
    });
  };

  const clearAll = () => {
    setBlockingTypes({ type1: false, type2: false, type3: false });
    setDateRange({ from: '', to: '' });
    setSelectedTime('');
    setTimePeriod('AM');
    setRulesTriggered({
      appointmentApplicationChecker: false,
      calendarChecking: false,
      applicantsChecker: false,
      loginChecker: false,
      multiRouteApplicationAccess: false,
      multiRouteSlotAvailabilityChecker: false,
      multiRouteLogin: false,
      maliciousUserAgent: false
    });
    setCountries({
      india: false,
      unitedStates: false,
      france: false,
      china: false,
      unitedKingdom: false
    });
  };

  const handleApply = () => {
    onApply({
      blockingTypes,
      dateRange,
      selectedTime,
      timePeriod,
      rulesTriggered,
      countries
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-base font-semibold text-gray-900">Filters</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {/* Blocking Type */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-900">Blocking Type</h3>
              <button onClick={selectAllBlockingTypes} className="text-sm text-blue-600 hover:text-blue-700 font-normal">Select all</button>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={blockingTypes.type1} onChange={() => handleBlockingTypeChange('type1')} />
                <span>30 Days Blocking</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={blockingTypes.type2} onChange={() => handleBlockingTypeChange('type2')} />
                <span>7 Days Blocking</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={blockingTypes.type3} onChange={() => handleBlockingTypeChange('type3')} />
                <span>Permanent Blocking</span>
              </label>
            </div>
          </div>

          {/* Date and Time */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Blocking Date and Time</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <label className="text-sm text-gray-700 w-12 flex-shrink-0">From</label>
                <div className="flex-1 relative">
                  <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10" />
                  <input type="date" value={dateRange.from} onChange={(e) => setDateRange(prev => ({ ...prev, from: e.target.value }))} className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 cursor-pointer" />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="text-sm text-gray-700 w-12 flex-shrink-0">To</label>
                <div className="flex-1 relative">
                  <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10" />
                  <input type="date" value={dateRange.to} onChange={(e) => setDateRange(prev => ({ ...prev, to: e.target.value }))} className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 cursor-pointer" />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="text-sm text-gray-700 w-12 flex-shrink-0">Time</label>
                <div className="flex-1 relative">
                  <Clock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10" />
                  <input type="time" value={selectedTime} onChange={(e) => setSelectedTime(e.target.value)} className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 cursor-pointer" />
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setTimePeriod('AM')} className={`px-4 py-2 text-sm rounded-md border ${timePeriod === 'AM' ? 'bg-gray-100 text-gray-900 border-gray-300' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'}`}>AM</button>
                  <button onClick={() => setTimePeriod('PM')} className={`px-4 py-2 text-sm rounded-md border ${timePeriod === 'PM' ? 'bg-gray-100 text-gray-900 border-gray-300' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'}`}>PM</button>
                </div>
              </div>
            </div>
          </div>

          {/* Rules Triggered */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-900">Rules Triggered</h3>
              <button onClick={selectAllRules} className="text-sm text-blue-600 hover:text-blue-700 font-normal">Select all</button>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {Object.entries(rulesTriggered).map(([key, value]) => (
                <label key={key} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={value} onChange={() => handleRuleChange(key as keyof typeof rulesTriggered)} className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                  <span className="text-sm text-gray-700">{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Countries */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-900">Country</h3>
              <button onClick={selectAllCountries} className="text-sm text-blue-600 hover:text-blue-700 font-normal">Select all</button>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {Object.entries(countries).map(([key, value]) => (
                <label key={key} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={value} onChange={() => handleCountryChange(key as keyof typeof countries)} className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                  <span className="text-sm text-gray-700">{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200 bg-white">
          <button onClick={clearAll} className="px-5 py-2 text-sm text-gray-700 hover:text-gray-900">Clear All</button>
          <button onClick={handleApply} className="px-6 py-2 text-sm text-white bg-blue-600 rounded-md hover:bg-blue-700">Apply</button>
        </div>
      </div>
    </div>
  );
};

export default FilterPopup;
