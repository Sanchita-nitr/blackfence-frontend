import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Info, ChevronDown } from 'lucide-react';
import axios from 'axios';
import InfoTooltip from "../../../../core/components/InfoTip";


const TrendOverTime = ({ onError }) => {
  const BASE_URL = "https://blackfence.test.saptanglabs.com/api/";
  
  const [timeRange, setTimeRange] = useState('12 Months');
  const [showSeverityDropdown, setShowSeverityDropdown] = useState(false);
  const [selectedSeverities, setSelectedSeverities] = useState({
    critical: true,
    high: true,
    medium: true,
    low: false,
  });
  const [trendData, setTrendData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // const severityColors = {
  //   critical: '#ef4444', // red
  //   high: '#f97316', // orange
  //   medium: '#3b82f6', // blue
  //   low: '#10b981', // green
  // };

  const toggleSeverity = (severity) => {
    setSelectedSeverities((prev) => ({
      ...prev,
      [severity]: !prev[severity],
    }));
  };

  useEffect(() => {
    const fetchTrendData = async () => {
      setLoading(true);
      setError(null);

      try {
        const severities = Object.entries(selectedSeverities)
          .filter(([_, value]) => value)
          .map(([key]) => key.toUpperCase());

        const payload = { severities, period: timeRange };

        const response = await axios.post(
          `${BASE_URL}v1/dashboard/get-trend-over-time`,
          payload
        );

        const resData = response.data?.data;
        if (!resData?.month_wise_counts) {
          throw new Error("Invalid response format");
        }

        const formattedData = Object.entries(resData.month_wise_counts).map(
          ([month, count]) => ({
            date: formatDateLabel(month, timeRange),
            exposed: count,
            rawDate: month,
          })
        );

        setTrendData(formattedData);
      } catch (err) {
        console.error("Error fetching trend data:", err);
        setError("Failed to fetch trend data");
        if (onError) {
          onError({
            component: 'TrendOverTime',
            message: 'Failed to load trend data',
          });
        }
      } finally {
        setLoading(false);
      }
    };

    fetchTrendData();
  }, [timeRange, selectedSeverities]);

  // Format date labels based on period
  const formatDateLabel = (dateString, period) => {
    const date = new Date(dateString);
    
    if (period === '7 days') {
      return date.toLocaleDateString('en-US', { weekday: 'short' }); // Mon, Tue, etc.
    } else if (period === '3 Months') {
      const weekNumber = Math.ceil(date.getDate() / 7);
      return `Week ${weekNumber}`;
    } else if (period === '12 Months') {
      return date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(); // JAN, FEB, etc.
    }
    return dateString;
  };

  // Dynamic Y-axis formatting
  const formatYAxis = (value) => {
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `${(value / 1000).toFixed(0)}k`;
    }
    return value;
  };

  // Calculate dynamic Y-axis domain
  const getYAxisDomain = () => {
    if (trendData.length === 0) return [0, 100000];

    const allValues = trendData.map((item) => item.exposed || 0);
    const maxValue = Math.max(...allValues, 0);
    const padding = maxValue * 0.2;
    const upperLimit = Math.ceil((maxValue + padding) / 100000) * 100000;
    
    return [0, upperLimit || 100000];
  };

  // Generate Y-axis ticks dynamically
  const getYAxisTicks = () => {
    const [min, max] = getYAxisDomain();
    const step = max / 5;
    return [0, step, step * 2, step * 3, step * 4, max];
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white px-3 py-2 rounded-lg shadow-lg border border-gray-200">
          <p className="text-xs font-semibold text-gray-800 mb-1">{label}</p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-xs text-gray-600">Total Leaked Records:</span>
            <span className="text-xs font-semibold text-gray-800">
              {formatYAxis(payload[0].value)}
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  // Get active severities for legend
  const activeSeverities = Object.entries(selectedSeverities)
    .filter(([_, isActive]) => isActive)
    .map(([severity]) => severity);

  return (
    <div className="bg-[#FFFFFF] rounded-lg shadow p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold text-gray-800">Trend Over Time</h3>
          <InfoTooltip text="Visualise leak surges and declines over time and correlate them with company events"/>
        </div>

        <div className="flex items-center gap-4">
          {/* Legend */}
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500" />
            <span className="text-sm text-gray-600">Total Leaked Records</span>
          </div>

          {/* Period Buttons */}
          <div className="flex gap-2">
            {['7 days', '3 Months', '12 Months'].map((period) => (
              <button
                key={period}
                onClick={() => setTimeRange(period)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  timeRange === period
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {period}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Severity Dropdown */}
      <div className="mb-6 relative">
        <button
          onClick={() => setShowSeverityDropdown(!showSeverityDropdown)}
          className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white w-48 flex items-center justify-between"
        >
          <span className="text-gray-700">Severity options</span>
          <ChevronDown
            className={`w-4 h-4 text-gray-500 transition-transform ${
              showSeverityDropdown ? 'rotate-180' : ''
            }`}
          />
        </button>

        {showSeverityDropdown && (
          <>
            {/* Backdrop to close dropdown */}
            <div
              className="fixed inset-0 z-10"
              onClick={() => setShowSeverityDropdown(false)}
            />
            <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20 py-2">
              {Object.keys(selectedSeverities).map((severity) => (
                <label
                  key={severity}
                  className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedSeverities[severity]}
                    onChange={() => toggleSeverity(severity)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700 capitalize flex items-center gap-2">
                    {/* <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: severityColors[severity] }}
                    /> */}
                    {severity}
                  </span>
                </label>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      {/* Chart */}
      <div className="h-80 relative">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75 z-10">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        )}
        
        {!loading && trendData.length === 0 ? (
          <div className="h-full flex items-center justify-center text-gray-400">
            No data available
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={trendData}
              margin={{ top: 5, right: 30, left: 10, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e5e7eb"
                horizontal={true}
                vertical={false}
              />
              <XAxis
                dataKey="date"
                stroke="#6b7280"
                tick={{ fill: '#6b7280', fontSize: 12 }}
                tickLine={false}
                axisLine={{ stroke: '#e5e7eb' }}
                dy={10}
              />
              <YAxis
                stroke="#6b7280"
                tick={{ fill: '#6b7280', fontSize: 12 }}
                tickLine={false}
                axisLine={{ stroke: '#e5e7eb' }}
                tickFormatter={formatYAxis}
                domain={getYAxisDomain()}
                ticks={getYAxisTicks()}
                dx={-10}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#dbeafe', strokeWidth: 2 }} />
              
              <Line
                type="monotone"
                dataKey="exposed"
                stroke="#3b82f6"
                strokeWidth={3}
                strokeDasharray="5 5"
                dot={false}
                activeDot={{ r: 6, strokeWidth: 2, fill: '#3b82f6', stroke: '#fff' }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default TrendOverTime;