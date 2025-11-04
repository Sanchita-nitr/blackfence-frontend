import React, { useState, useEffect } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis
} from 'recharts';

const API_URL = 'https://blackfence.test.saptanglabs.com/api/brandfence/v1/dashboard/get-threat-landscape';
const PIE_COLORS = ['#3B82F6', '#93C5FD', '#FDE68A', '#86EFAC', '#34D399', '#FCA5A5', '#F97316'];

/* ---------- PERIOD DROPDOWN ---------- */
const PeriodDropdown = ({ isOpen, selectedPeriod, onToggle, onSelect, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleClick = () => onClose();
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [isOpen, onClose]);

  const periods = [
    { value: 'this_month', label: 'This Month' },
    { value: 'last_month', label: 'Last Month' },
    { value: 'last_week', label: 'Last Week' },
  ];

  return (
    <div className="relative" onClick={(e) => e.stopPropagation()}>
      <button
        onClick={onToggle}
        className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {periods.find(p => p.value === selectedPeriod)?.label || 'Select Period'}
        <span className="ml-2">▼</span>
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-10">
          {periods.map(period => (
            <button
              key={period.value}
              onClick={() => onSelect(period.value)}
              className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${
                selectedPeriod === period.value ? 'bg-blue-50 text-blue-700' : 'text-gray-700'
              }`}
            >
              {period.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

/* ---------- PIE CHART ---------- */
const ThreatLandscapePie = ({ data }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
    <h3 className="text-sm font-semibold text-gray-700 mb-4">Threats by Category</h3>
    <div className="flex items-center justify-center gap-8">
      <ResponsiveContainer width={240} height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%" cy="50%"
            outerRadius={100}
            dataKey="count"
            nameKey="category"
            strokeWidth={0}
          >
            {data.map((_, i) => (
              <Cell key={`cell-${i}`} fill={PIE_COLORS[i % PIE_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>

      <div className="flex flex-col gap-3">
        {data.map((entry, i) => (
          <div key={entry.category} className="flex items-center gap-3">
            <div
              className="w-3 h-3 rounded-full flex-shrink-0"
              style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }}
            />
            <span className="text-sm text-gray-700 flex-1">{entry.category}</span>
            <span className="text-sm font-semibold text-gray-900">{entry.count}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ---------- HORIZONTAL STACKED BAR ---------- */
const ThreatSourceBar = ({ data }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-sm font-semibold text-gray-700">Threats by Source Platform</h3>
      <div className="flex items-center gap-4 text-xs text-gray-600">
        {[
          { label: 'Critical', color: '#F87171' },
          { label: 'High',     color: '#FDE047' },
          { label: 'Medium',   color: '#93C5FD' },
          { label: 'Low',      color: '#86EFAC' },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }} />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>

    <ResponsiveContainer width="100%" height={400}>
      <BarChart
        data={data}
        layout="vertical"
        barCategoryGap={12}
        barSize={16}
        margin={{ left: 80, right: 20, top: 5, bottom: 5 }}
      >
        <XAxis type="number" hide />
        
        <YAxis
          type="category"
          dataKey="platform"
          width={80}
          tick={{ fontSize: 12, fill: '#6B7280' }}
          axisLine={false}
          tickLine={false}
        />

        <Tooltip />

        <Bar dataKey="critical" stackId="a" fill="#F87171" radius={[0, 0, 0, 0]} />
        <Bar dataKey="high"     stackId="a" fill="#FDE047" radius={[0, 0, 0, 0]} />
        <Bar dataKey="medium"   stackId="a" fill="#93C5FD" radius={[0, 0, 0, 0]} />
        <Bar dataKey="low"      stackId="a" fill="#86EFAC" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

/* ---------- MAIN COMPONENT ---------- */
const ThreatLandscape = () => {
  const [pieData, setPieData] = useState([]);
  const [barData, setBarData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedSummarySort, setSelectedSummarySort] = useState('this_month');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [periodLabel, setPeriodLabel] = useState('This Month');

  const periodLabelMap = {
    this_month: 'This Month',
    last_month: 'Last Month',
    last_week: 'Last Week',
    custom: 'Custom Period',
  };

  const fetchThreatData = async (sort = 'this_month') => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ sort }),
      });
      const json = await res.json();

      if (json.success && json.data) {
        setPieData(json.data.threats_by_category.map(c => ({
          category: c.category,
          count: c.count,
        })));

        setBarData(json.data.threats_by_source_platform.map(p => ({
          platform: p.platform === 'FB' ? 'Facebook' :
                    p.platform === 'Twitter' ? 'Twitter/X' : p.platform,
          critical: p.critical,
          high: p.high,
          medium: p.medium,
          low: p.low,
        })));

        setPeriodLabel(periodLabelMap[sort] || 'Custom');
      } else {
        throw new Error(json.message || 'Failed to load data');
      }
    } catch (e) {
      setError(e.message);
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handlePeriodSelect = (value) => {
    setSelectedSummarySort(value);
    setDropdownOpen(false);
    fetchThreatData(value);
  };

  useEffect(() => {
    fetchThreatData(selectedSummarySort);
  }, []);

  return (
    <div className="bg-gray-50">
      <div className="mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-6">

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-semibold text-gray-900">Threat Landscape</h2>
                <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">
                  i
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-1">{periodLabel}</p>
            </div>

            {/* Period Dropdown */}
            <div className="relative">
              <PeriodDropdown
                isOpen={dropdownOpen}
                selectedPeriod={selectedSummarySort}
                onToggle={() => setDropdownOpen(v => !v)}
                onSelect={handlePeriodSelect}
                onClose={() => setDropdownOpen(false)}
              />
            </div>
          </div>

          {/* Loading / Error */}
          {loading && (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
            </div>
          )}

          {error && (
            <div className="text-red-600 text-center p-4 bg-red-50 rounded-md mb-4">
              Error: {error}
            </div>
          )}

          {/* Charts */}
          {!loading && !error && (pieData.length || barData.length) && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {pieData.length ? <ThreatLandscapePie data={pieData} /> : null}
              {barData.length ? <ThreatSourceBar data={barData} /> : null}
            </div>
          )}

          {!loading && !error && !pieData.length && !barData.length && (
            <div className="text-gray-500 text-center p-8">No threat data available.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ThreatLandscape;