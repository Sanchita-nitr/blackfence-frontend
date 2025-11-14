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
    maliciousUserAgent: boolean;
    rule2: boolean;
    rule3: boolean;
    rule4: boolean;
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
    type1: false, // 30 Days blocking
    type2: false, // 7 Days blocking
    type3: false  // Permanent blocking
  });

  const [dateRange, setDateRange] = useState({
    from: '',
    to: ''
  });

  const [selectedTime, setSelectedTime] = useState('');
  const [timePeriod, setTimePeriod] = useState('AM');

  const [rulesTriggered, setRulesTriggered] = useState({
    maliciousUserAgent: false,  // Malicious user agent
    rule2: false,               // Multi-Route Login
    rule3: false,               // Multi-Route Application Access
    rule4: false                // Suspicious Activity
  });

  const [countries, setCountries] = useState({
    india: false,
    unitedStates: false,
    france: false,
    china: false,
    unitedKingdom: false
  });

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
    setRulesTriggered({
      maliciousUserAgent: !allSelected,
      rule2: !allSelected,
      rule3: !allSelected,
      rule4: !allSelected
    });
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
    setRulesTriggered({ maliciousUserAgent: false, rule2: false, rule3: false, rule4: false });
    setCountries({ india: false, unitedStates: false, france: false, china: false, unitedKingdom: false });
  };

  const handleApply = () => {
    if (onApply) {
      onApply({
        blockingTypes,
        dateRange,
        selectedTime,
        timePeriod,
        rulesTriggered,
        countries
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-base font-semibold text-gray-900">Filters</h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {/* Blocking Type */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-900">Blocking Type</h3>
              <button 
                onClick={selectAllBlockingTypes}
                className="text-sm text-blue-600 hover:text-blue-700 font-normal"
              >
                Select all
              </button>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={blockingTypes.type1}
                  onChange={() => handleBlockingTypeChange('type1')}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700">30 Days Blocking</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={blockingTypes.type2}
                  onChange={() => handleBlockingTypeChange('type2')}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700">7 Days Blocking</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={blockingTypes.type3}
                  onChange={() => handleBlockingTypeChange('type3')}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700">Permanent Blocking</span>
              </label>
            </div>
          </div>

          {/* Blocking Date and Time */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Blocking Date and Time</h3>
            
            {/* Date Range */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <label className="text-sm text-gray-700 w-12 flex-shrink-0">From</label>
                <div className="flex-1 relative">
                  <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10" />
                  <input
                    type="date"
                    value={dateRange.from}
                    onChange={(e) => setDateRange(prev => ({ ...prev, from: e.target.value }))}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
                    style={{
                      colorScheme: 'light'
                    }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <label className="text-sm text-gray-700 w-12 flex-shrink-0">To</label>
                <div className="flex-1 relative">
                  <Calendar size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10" />
                  <input
                    type="date"
                    value={dateRange.to}
                    onChange={(e) => setDateRange(prev => ({ ...prev, to: e.target.value }))}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
                    style={{
                      colorScheme: 'light'
                    }}
                  />
                </div>
              </div>

              {/* Time Selection */}
              <div className="flex items-center gap-3">
                <label className="text-sm text-gray-700 w-12 flex-shrink-0">Time</label>
                <div className="flex-1 relative">
                  <Clock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10" />
                  <input
                    type="time"
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    placeholder="Select time"
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md text-sm text-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
                    style={{
                      colorScheme: 'light'
                    }}
                  />
                  {!selectedTime && (
                    <span className="absolute left-10 top-1/2 -translate-y-1/2 text-sm text-gray-400 pointer-events-none">
                      Select time
                    </span>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setTimePeriod('AM')}
                    className={`px-4 py-2 text-sm font-normal rounded-md transition-colors border ${
                      timePeriod === 'AM'
                        ? 'bg-gray-100 text-gray-900 border-gray-300'
                        : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    AM
                  </button>
                  <button
                    onClick={() => setTimePeriod('PM')}
                    className={`px-4 py-2 text-sm font-normal rounded-md transition-colors border ${
                      timePeriod === 'PM'
                        ? 'bg-gray-100 text-gray-900 border-gray-300'
                        : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    PM
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Rules Triggered */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-900">Rules Triggered</h3>
              <button 
                onClick={selectAllRules}
                className="text-sm text-blue-600 hover:text-blue-700 font-normal"
              >
                Select all
              </button>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rulesTriggered.maliciousUserAgent}
                  onChange={() => handleRuleChange('maliciousUserAgent')}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700">Malicious User Agent</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rulesTriggered.rule2}
                  onChange={() => handleRuleChange('rule2')}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700">Multi-Route Login</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rulesTriggered.rule3}
                  onChange={() => handleRuleChange('rule3')}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700">Multi-Route Application Access</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rulesTriggered.rule4}
                  onChange={() => handleRuleChange('rule4')}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700">Suspicious Activity</span>
              </label>
            </div>
          </div>

          {/* Country */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-900">Country</h3>
              <button 
                onClick={selectAllCountries}
                className="text-sm text-blue-600 hover:text-blue-700 font-normal"
              >
                Select all
              </button>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={countries.india}
                  onChange={() => handleCountryChange('india')}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700">India</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={countries.unitedStates}
                  onChange={() => handleCountryChange('unitedStates')}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700">United States</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={countries.france}
                  onChange={() => handleCountryChange('france')}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700">France</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={countries.china}
                  onChange={() => handleCountryChange('china')}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700">China</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer w-full">
                <input
                  type="checkbox"
                  checked={countries.unitedKingdom}
                  onChange={() => handleCountryChange('unitedKingdom')}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700">United Kingdom</span>
              </label>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200 bg-white">
          <button
            onClick={clearAll}
            className="px-5 py-2 text-sm font-normal text-gray-700 hover:text-gray-900 transition-colors"
          >
            Clear All
          </button>
          <button
            onClick={handleApply}
            className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors shadow-sm"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterPopup;