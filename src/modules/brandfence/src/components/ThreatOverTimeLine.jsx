// src/components/ThreatDashboard.jsx
import React, { useState, useEffect } from 'react';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, Legend,
  CartesianGrid, ResponsiveContainer
} from 'recharts';
import PeriodDropdown from '../../../../core/components/PeriodDropdown';

const ThreatDashboard = () => {
  /* ---------- Left Panel (Trend) ---------- */
  const [leftDropdownOpen, setLeftDropdownOpen] = useState(false);
  const [leftFilter, setLeftFilter] = useState('3months'); // API values

  /* ---------- Right Panel (Fake Ads) ---------- */
  const [rightDropdownOpen, setRightDropdownOpen] = useState(false);
  const [rightFilter, setRightFilter] = useState('7days'); // default

  /* ---------- Chart State ---------- */
  const [trendData, setTrendData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedSeverities] = useState(['CRITICAL', 'HIGH', 'MEDIUM', 'LOW']);

  const BASE_URL = 'https://blackfence.test.saptanglabs.com/api/brandfence/v1/dashboard';

  /* ---------- Helpers ---------- */
  const formatRequestDate = (date) => {
    const pad = (n) => n.toString().padStart(2, '0');
    const ms = date.getMilliseconds().toString().padStart(3, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}.${ms}Z`;
  };

  const getPayload = (filter) => {
    const end = new Date();
    const start = new Date();

    if (filter === '7days') start.setDate(end.getDate() - 7);
    else if (filter === '3months') start.setMonth(end.getMonth() - 3);
    else if (filter === '12months') start.setFullYear(end.getFullYear() - 1);

    return {
      severities: selectedSeverities,
      period: filter,
      start_date: formatRequestDate(start),
      end_date: formatRequestDate(end),
    };
  };

  const getDisplayText = (filter) => {
    switch (filter) {
      case '7days': return 'Last Week';
      case '3months': return 'Last 3 Months';
      case '12months': return 'Last Year';
      default: return 'Last 3 Months';
    }
  };

  /* ---------- Left Panel: Fetch Trend Data ---------- */
  useEffect(() => {
    const fetchTrendData = async () => {
      setLoading(true);
      setError(null);
      try {
        const payload = getPayload(leftFilter);
        const response = await fetch(`${BASE_URL}/get-trend-over-time`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!response.ok) throw new Error('Failed to fetch trend data');

        const { data } = await response.json();
        const res = data;

        if (!res?.trend_counts) throw new Error('Invalid API response');

        const sevCounts = res.severity_counts || {};
        const totalCount = res.total_count || 0;
        const isEmpty = Object.keys(sevCounts).length === 0;

        const proportions = {};
        if (isEmpty) {
          ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].forEach((s) => (proportions[s] = 0));
        } else {
          let sum = 0;
          Object.entries(sevCounts).forEach(([sev, cnt]) => {
            const key = sev.toUpperCase();
            proportions[key] = cnt;
            sum += cnt;
          });
          const scale = sum > 0 ? totalCount / sum : 1;
          Object.keys(proportions).forEach((k) => (proportions[k] *= scale));
        }

        const chartData = Object.entries(res.trend_counts).map(([label, total]) => {
          const point = { month: label, total };
          if (isEmpty) {
            point.critical = point.high = point.medium = point.low = 0;
          } else {
            point.critical = totalCount > 0
              ? Math.round((proportions.CRITICAL || 0) * (total / totalCount))
              : 0;
            point.high = totalCount > 0
              ? Math.round((proportions.HIGH || 0) * (total / totalCount))
              : 0;
            point.medium = totalCount > 0
              ? Math.round((proportions.MEDIUM || 0) * (total / totalCount))
              : 0;
            point.low = totalCount > 0
              ? Math.round((proportions.LOW || 0) * (total / totalCount))
              : 0;
          }
          return point;
        });

        if (leftFilter === '7days') {
          const order = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
          chartData.sort((a, b) => order.indexOf(a.month) - order.indexOf(b.month));
        } else {
          chartData.sort((a, b) => {
            const weekA = parseInt(a.month.split(' ')[1]);
            const weekB = parseInt(b.month.split(' ')[1]);
            return weekA - weekB;
          });
        }

        setTrendData(chartData);
      } catch (err) {
        console.error(err);
        setError(err.message || 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    fetchTrendData();
  }, [leftFilter]);

  const formatYAxis = (value) => {
    if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
    if (value >= 1_000) return `${Math.round(value / 1_000)}k`;
    return value;
  };

  /* ---------- Render ---------- */
  return (
    <div className="bg-gray-50 font-sans">
      <style jsx>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .spinner {
          animation: spin 1s linear infinite;
        }
      `}</style>

      <div className="grid grid-cols-12 gap-6">
        {/* ---------- LEFT PANEL – 70% ---------- */}
        <div className="col-span-12 lg:col-span-8 bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold text-gray-900">Trend Over Time</h2>
              <div className="w-4 h-4 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center font-bold cursor-pointer">
                i
              </div>
            </div>

            {/* PeriodDropdown for LEFT */}
            <div className="relative">
              <PeriodDropdown
                isOpen={leftDropdownOpen}
                selectedPeriod={leftFilter}
                onToggle={() => setLeftDropdownOpen((v) => !v)}
                onSelect={(period) => {
                  setLeftFilter(period);
                  setLeftDropdownOpen(false);
                }}
                onClose={() => setLeftDropdownOpen(false)}
              />

            </div>
          </div>

          <p className="text-xs text-gray-500 mb-5">October 9–10</p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3 rounded-md mb-4">
              {error}
            </div>
          )}

          {loading ? (
            <div className="flex justify-center items-center h-80">
              <div className="w-10 h-10 border-4 border-gray-200 border-t-blue-600 rounded-full spinner" />
            </div>
          ) : trendData.length === 0 ? (
            <div className="flex justify-center items-center h-80 text-gray-500 text-sm">
              No data available
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={340}>
              <LineChart data={trendData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={{ stroke: '#e5e7eb' }} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} axisLine={false} tickLine={false} tickFormatter={formatYAxis} />
                <Tooltip
                  contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '6px', fontSize: '12px' }}
                  formatter={formatYAxis}
                />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '16px' }} iconType="line" />
                <Line type="monotone" dataKey="total" stroke="#60a5fa" strokeWidth={2} strokeDasharray="5 5" name="Total" dot={false} />
                <Line type="monotone" dataKey="critical" stroke="#f87171" strokeWidth={2} strokeDasharray="5 5" name="Critical" dot={false} />
                <Line type="monotone" dataKey="high" stroke="#fbbf24" strokeWidth={2} strokeDasharray="5 5" name="High" dot={false} />
                <Line type="monotone" dataKey="medium" stroke="#a3e635" strokeWidth={2} strokeDasharray="5 5" name="Medium" dot={false} />
                <Line type="monotone" dataKey="low" stroke="#34d399" strokeWidth={2} strokeDasharray="5 5" name="Low" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* ---------- RIGHT PANEL – 30% ---------- */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-sm font-semibold text-gray-900">Fake Reviews & Ads Snapshot</h2>

            {/* PeriodDropdown for RIGHT */}
            <div className="relative">
              <PeriodDropdown
                isOpen={rightDropdownOpen}
                selectedPeriod={rightFilter}
                onToggle={() => setRightDropdownOpen((v) => !v)}
                onSelect={(period) => {
                  setRightFilter(period);
                  setRightDropdownOpen(false);
                }}
                onClose={() => setRightDropdownOpen(false)}
              />

             
            </div>
          </div>

          <p className="text-xs text-gray-500 mb-5">October 6–10</p>

          <div className="relative flex items-center border border-gray-200 rounded-md mb-5 overflow-hidden">
            <div className="flex-1 text-center py-3 bg-gray-50 border-r border-gray-200">
              <div className="text-2xl font-bold text-gray-900">245</div>
              <div className="text-xs text-gray-600">Fake Ads Running</div>
            </div>
           
            <div className="flex-1 text-center py-3 bg-gray-50">
              <div className="text-2xl font-bold text-gray-900">11.3k</div>
              <div className="text-xs text-gray-600">Fake Google Maps Review</div>
            </div>
          </div>

          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                <h3 className="text-sm font-semibold text-gray-900 mb-1">Fake Google Review</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Recurring threat actor active across Telegram + Twitter, Phishing domains registered daily for past week
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThreatDashboard;