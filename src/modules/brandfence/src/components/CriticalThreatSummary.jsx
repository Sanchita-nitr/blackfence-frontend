// src/components/CriticalThreatSummary.jsx
import React, { useState, useEffect } from 'react';
import PeriodDropdown from '../../../../core/components/PeriodDropdown';
import InfoTooltip from '../../../../core/components/InfoTip';
import { VITE_REACT_URL } from '../../../../../config';

const BASE_URL = VITE_REACT_URL;

const CriticalThreatSummary = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState('Last Month'); // UI label
  const [summary, setSummary] = useState({
    total_leaks: 0,
    CRITICAL: 0,
    HIGH: 0,
    MEDIUM: 0,
    LOW: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // -----------------------------------------------------------------
  // 1. Convert UI label → API key (reverse lookup inside dropdown)
  // -----------------------------------------------------------------
  const getPeriodKeyFromLabel = (label) => {
    // The dropdown exports its internal options – we reuse them here.
    // If you prefer to keep the list in one place, you can import it.
    const labelToKey = {
      'Today': 'today',
      'This Week': 'this_week',
      'Last Week': 'last_week',
      'This Month': 'this_month',
      'Last Month': 'last_month',
      'This Year': 'this_year',
      'Last Year': 'last_year',
      'Till Date': 'till_date',
    };
    return labelToKey[label] || 'last_month';
  };

  // -----------------------------------------------------------------
  // 2. Human-readable date range (still computed locally)
  // -----------------------------------------------------------------
  const getDateRange = (key) => {
    const now = new Date();
    const fmt = (d) =>
      d.toLocaleString('en-US', { month: 'short', day: 'numeric' });

    let start, end;

    switch (key) {
      case 'today':
        start = end = now;
        break;
      case 'this_week':
        start = new Date(now);
        start.setDate(now.getDate() - now.getDay());
        end = new Date(start);
        end.setDate(start.getDate() + 6);
        break;
      case 'last_week':
        end = new Date(now);
        end.setDate(now.getDate() - now.getDay() - 1);
        start = new Date(end);
        start.setDate(end.getDate() - 6);
        break;
      case 'this_month':
        start = new Date(now.getFullYear(), now.getMonth(), 1);
        end = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        break;
      case 'last_month':
        start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        end = new Date(now.getFullYear(), now.getMonth(), 0);
        break;
      case 'this_year':
        start = new Date(now.getFullYear(), 0, 1);
        end = new Date(now.getFullYear(), 11, 31);
        break;
      case 'last_year':
        start = new Date(now.getFullYear() - 1, 0, 1);
        end = new Date(now.getFullYear() - 1, 11, 31);
        break;
      case 'till_date':
        start = new Date(1970, 0, 1);
        end = now;
        break;
      default:
        return selectedLabel;
    }

    const format = (d) => {
      const month = d.toLocaleString('en-US', { month: 'short' });
      const day = d.getDate();
      return `${month} ${day}`;
    };
    return `${format(start)}–${format(end)}`;
  };

  // -----------------------------------------------------------------
  // 3. API call – uses the key derived from the label
  // -----------------------------------------------------------------
  const fetchSummary = async (label) => {
    const periodKey = getPeriodKeyFromLabel(label);
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `${BASE_URL}brandfence/api/v1/dashboard/get-critical-threats-summary`,
        {
          method: 'POST',
          headers: {
            accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ sort: periodKey }),
        }
      );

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

  // -----------------------------------------------------------------
  // 4. Fetch on label change
  // -----------------------------------------------------------------
  useEffect(() => {
    fetchSummary(selectedLabel);
  }, [selectedLabel]);

  // -----------------------------------------------------------------
  // 5. UI helpers
  // -----------------------------------------------------------------
  const threats = [
    { label: 'Critical', count: summary.CRITICAL, color: 'bg-red-400', textColor: 'text-white' },
    { label: 'High', count: summary.HIGH, color: 'bg-orange-400', textColor: 'text-white' },
    { label: 'Medium', count: summary.MEDIUM, color: 'bg-yellow-400', textColor: 'text-gray-900' },
    { label: 'Low', count: summary.LOW, color: 'bg-green-400', textColor: 'text-white' },
  ];

  const total = summary.total_leaks;
  const dateRange = getDateRange(getPeriodKeyFromLabel(selectedLabel));

  const formatCount = (c) => (c > 0 ? c.toLocaleString() : <span className="text-gray-400">No Data</span>);

  // -----------------------------------------------------------------
  // 6. Render
  // -----------------------------------------------------------------
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-[400px] mt-10">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <div>
            <h2 className="text-base font-semibold text-gray-900">
              Threat Severity Summary
              <span className="ml-4">
                <InfoTooltip text="Summary of threats by severity level for the selected period." />
              </span>
            </h2>
            <p className="text-sm text-gray-500">{dateRange}</p>
          </div>
        </div>

        <PeriodDropdown
          isOpen={dropdownOpen}
          selectedPeriod={selectedLabel}
          onToggle={() => setDropdownOpen((o) => !o)}
          onSelect={(label) => {
            setSelectedLabel(label);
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
          <div className="mb-4">
            <p className="text-4xl font-bold text-gray-900 inline">
              {total > 0 ? total.toLocaleString() : '0'}
            </p>
            <span className="text-sm text-gray-600 ml-2">Total Threat records</span>
          </div>

          <div className="flex gap-4 mb-4">
            {threats.map((t, i) => (
              <div key={i} className="flex-1 flex flex-col items-center">
                <p className="text-xs text-gray-700 font-medium mb-2">{t.label}</p>
                <div
                  className={`w-full rounded-lg px-3 py-1.5 text-center transition-colors ${
                    t.count > 0 ? t.color : 'bg-gray-200'
                  }`}
                >
                  <p className={`text-sm font-bold ${t.count > 0 ? t.textColor : 'text-gray-500'}`}>
                    {formatCount(t.count)}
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