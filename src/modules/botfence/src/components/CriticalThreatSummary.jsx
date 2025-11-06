// src/components/CriticalThreatSummary.jsx
import React, { useState } from 'react';
import PeriodDropdown from '../../../../core/components/PeriodDropdown';

const CriticalThreatSummary = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('This_month');

  const threats = [
    { label: 'Critical', count: 8732, color: 'bg-red-400', textColor: 'text-white' },
    { label: 'High', count: 9390, color: 'bg-orange-400', textColor: 'text-white' },
    { label: 'Medium', count: 13970, color: 'bg-yellow-400', textColor: 'text-gray-900' },
    { label: 'Low', count: 2764, color: 'bg-green-400', textColor: 'text-white' },
  ];

  const total = threats.reduce((sum, t) => sum + t.count, 0);

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-[400px] mt-10">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold text-gray-900">Critical Threats Summary</h2>
          <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs">
            i
          </div>
        </div>

        {/* ONLY PeriodDropdown — no fallback button, no old UI */}
        <PeriodDropdown
          isOpen={dropdownOpen}
          selectedPeriod={selectedPeriod}
          onToggle={() => setDropdownOpen((v) => !v)}
          onSelect={(period) => {
            setSelectedPeriod(period);
            setDropdownOpen(false);
          }}
          onClose={() => setDropdownOpen(false)}
        />
      </div>

      <p className="text-sm text-gray-500 mb-2">October 8–16</p>

      <div className="mb-4">
        <p className="text-4xl font-bold text-gray-900">{total.toLocaleString()}</p>
        <p className="text-sm text-gray-600">Total Threat records</p>
      </div>

      <div className="flex gap-4 mb-4">
        {threats.map((threat, index) => (
          <div key={index} className="flex-1 flex flex-col items-center">
            <p className="text-xs text-gray-700 font-medium mb-2">{threat.label}</p>
            <div className={`w-full ${threat.color} rounded-lg px-3 py-1.5 text-center`}>
              <p className={`text-sm font-bold ${threat.textColor}`}>
                {threat.count.toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-3 mt-6">
        <div className="flex gap-2">
          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-bold">
            !
          </div>
          <p className="text-xs text-gray-700">
            <span className="font-semibold">Most urgent leak:</span> 2 admin accounts exposed in fresh malware log (Redline Stealer)
          </p>
        </div>

        <div className="flex gap-2">
          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-bold">
            !
          </div>
          <p className="text-xs text-gray-700">
            <span className="font-semibold">Most urgent leak:</span> 8,560 corporate emails identified in new dark web credential set
          </p>
        </div>

        <div className="flex gap-2">
          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-bold">
            !
          </div>
          <p className="text-xs text-gray-700">
            <span className="font-semibold">Critical:</span> Immediate password reset required for 2 high-profile accounts due to credential exposure
          </p>
        </div>
      </div>
    </div>
  );
};

export default CriticalThreatSummary;