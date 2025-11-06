// src/components/CriticalThreatSummary.jsx
import React, { useState, useEffect } from 'react';
import PeriodDropdown from '../../../../core/components/PeriodDropdown';
import InfoTooltip from '../../../../core/components/InfoTip';
import { VITE_REACT_URL } from '../../../../../config';

const BASE_URL = VITE_REACT_URL;

const CriticalThreatSummary = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('last_month');
  const [summary, setSummary] = useState({
    total_leaks: 0,
    CRITICAL: 0,
    HIGH: 0,
    MEDIUM: 0,
    LOW: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const periodMap = {
    'this_month': 'This Month',
    'last_month': 'Last Month',
    '7days': 'Last 7 Days',
    '3months': 'Last 3 Months',
    '12months': 'Last 12 Months',
  };

  const getDateRange = (period) => {
    const now = new Date();
    const options = { month: 'short', day: 'numeric' };
    let start, end;

    switch (period) {
      case '7days':
        end = new Date(now);
        start = new Date(now);
        start.setDate(now.getDate() - 6);
        break;

      case 'this_month':
        start = new Date(now.getFullYear(), now.getMonth(), 1);
        end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        break;

      case 'last_month':
        start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        end = new Date(now.getFullYear(), now.getMonth(), 0);
        break;

      case '3months':
        end = new Date(now);
        start = new Date(now);
        start.setMonth(now.getMonth() - 2);
        start.setDate(1);
        break;

      case '12months':
        end = new Date(now);
        start = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate() + 1);
        break;

      default:
        return 'Selected Period';
    }

    const format = (date) => {
      const month = date.toLocaleString('en-US', { month: 'short' });
      const day = date.getDate();
      return `${month} ${day}`;
    };

    return `${format(start)}–${format(end)}`;
  };

  const fetchSummary = async (period) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${BASE_URL}brandfence/v1/dashboard/get-critical-threats-summary`, {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ sort: period }),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const result = await response.json();

      if (result.success && result.data) {
        setSummary(result.data);
      } else {
        throw new Error(result.message || 'Failed to fetch summary');
      }
    } catch (err) {
      console.error('Error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary(selectedPeriod);
  }, [selectedPeriod]);

  const threats = [
    { label: 'Critical', count: summary.CRITICAL, color: 'bg-red-400', textColor: 'text-white' },
    { label: 'High', count: summary.HIGH, color: 'bg-orange-400', textColor: 'text-white' },
    { label: 'Medium', count: summary.MEDIUM, color: 'bg-yellow-400', textColor: 'text-gray-900' },
    { label: 'Low', count: summary.LOW, color: 'bg-green-400', textColor: 'text-white' },
  ];

  const total = summary.total_leaks;
  const dateRange = getDateRange(selectedPeriod);

  const formatCount = (count) => {
    return count > 0 ? count.toLocaleString() : <span className="text-gray-400">No Data</span>;
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-[400px] mt-10">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <div>
          <h2 className="text-base font-semibold text-gray-900">Critical Threats Summary
            <span className='ml-4'><InfoTooltip text="Summary of threats by severity level for the selected period." /></span>
          </h2>
           <p className="text-sm text-gray-500">{dateRange}</p>

          </div>
          {/* <InfoTooltip text="Summary of threats by severity level for the selected period." /> */}
        </div>
        

        <PeriodDropdown
          isOpen={dropdownOpen}
          selectedPeriod={periodMap[selectedPeriod] || 'This Month'}
          onToggle={() => setDropdownOpen(prev => !prev)}
          onSelect={(periodLabel) => {
            const key = Object.keys(periodMap).find(k => periodMap[k] === periodLabel);
            if (key) setSelectedPeriod(key);
            setDropdownOpen(false);
          }}
          onClose={() => setDropdownOpen(false)}
        />
      </div>
     

      {error && <p className="text-xs text-red-600 mb-3">Error: {error}</p>}

      {loading ? (
        <div className="flex justify-center items-center h-32">
          <div className="w-6 h-6 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
        </div>
      ) : (
        <>
          {/* Dynamic Date Range */}
          {/* <p className="text-sm text-gray-500">{dateRange}</p> */}

          {/* Total Count + Label in One Line */}
          <div className="mb-4">
            <p className="text-4xl font-bold text-gray-900 inline">
              {total > 0 ? total.toLocaleString() : '0'}
            </p>
            <span className="text-sm text-gray-600 ml-2">
              Total Threat records
            </span>
          </div>

          <div className="flex gap-4 mb-4">
            {threats.map((threat, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <p className="text-xs text-gray-700 font-medium mb-2">{threat.label}</p>
                <div
                  className={`w-full rounded-lg px-3 py-1.5 text-center transition-colors ${
                    threat.count > 0 ? threat.color : 'bg-gray-200'
                  }`}
                >
                  <p className={`text-sm font-bold ${threat.count > 0 ? threat.textColor : 'text-gray-500'}`}>
                    {formatCount(threat.count)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {summary.CRITICAL > 0 ? (
            <div className="space-y-3 mt-6">
              <div className="flex gap-2">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-bold">
                  !
                </div>
                <p className="text-xs text-gray-700">
                  <span className="font-semibold">Critical:</span> Immediate action required
                </p>
              </div>
            </div>
          ) : (
            <p className="text-xs text-gray-500 mt-6">No critical threats in this period.</p>
          )}
        </>
      )}
    </div>
  );
};

export default CriticalThreatSummary;