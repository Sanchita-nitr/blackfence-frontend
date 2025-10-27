import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { trendData } from "../data/dashboardData";

function TrendOverTime() {
  const [selectedSeverities, setSelectedSeverities] = useState({
    critical: true,
    high: false,
    medium: true,
    low: true
  });

  const [timeRange, setTimeRange] = useState('12months');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleSeverity = (severity) => {
    setSelectedSeverities(prev => ({
      ...prev,
      [severity]: !prev[severity]
    }));
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-semibold text-gray-800">Trend Over Time</h2>
          <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        
        {/* Time Range Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => setTimeRange('7days')}
            className={`px-3 py-1 text-sm rounded ${
              timeRange === '7days' ? 'bg-gray-100 text-gray-700' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            7 days
          </button>
          <button
            onClick={() => setTimeRange('3months')}
            className={`px-3 py-1 text-sm rounded ${
              timeRange === '3months' ? 'bg-gray-100 text-gray-700' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            3 Months
          </button>
          <button
            onClick={() => setTimeRange('12months')}
            className={`px-3 py-1 text-sm rounded ${
              timeRange === '12months' ? 'bg-blue-600 text-white' : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            12 Months
          </button>
        </div>
      </div>

      {/* Severity Options Dropdown and Labels - In One Line */}
      <div className="mb-4 flex items-center gap-6">
        {/* Dropdown */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center justify-between w-48 px-4 py-2 text-sm border border-gray-300 rounded-md bg-white hover:bg-gray-50"
          >
            <span className="text-gray-700">Severity options</span>
            <svg 
              className={`w-4 h-4 text-gray-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          {/* Dropdown Content */}
          {dropdownOpen && (
            <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-10 p-3">
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded">
                  <input
                    type="checkbox"
                    checked={selectedSeverities.critical}
                    onChange={() => toggleSeverity('critical')}
                    className="w-4 h-4 text-red-500 border-gray-300 rounded focus:ring-red-500"
                  />
                  <span className="text-sm text-gray-700">Critical</span>
                </label>
                
                <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded">
                  <input
                    type="checkbox"
                    checked={selectedSeverities.high}
                    onChange={() => toggleSeverity('high')}
                    className="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
                  />
                  <span className="text-sm text-gray-700">High</span>
                </label>
                
                <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded">
                  <input
                    type="checkbox"
                    checked={selectedSeverities.medium}
                    onChange={() => toggleSeverity('medium')}
                    className="w-4 h-4 text-yellow-500 border-gray-300 rounded focus:ring-yellow-500"
                  />
                  <span className="text-sm text-gray-700">Medium</span>
                </label>
                
                <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-1 rounded">
                  <input
                    type="checkbox"
                    checked={selectedSeverities.low}
                    onChange={() => toggleSeverity('low')}
                    className="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">Low</span>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Legend Labels - In One Line */}
        <div className="flex items-center gap-6 text-sm flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span className="text-gray-600 whitespace-nowrap">Total Leaked Records</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span className="text-gray-600 whitespace-nowrap">Critical</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <span className="text-gray-600 whitespace-nowrap">Medium</span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="month" 
              tick={{ fill: '#999', fontSize: 12 }}
              axisLine={{ stroke: '#e0e0e0' }}
            />
            <YAxis 
              tick={{ fill: '#999', fontSize: 12 }}
              axisLine={{ stroke: '#e0e0e0' }}
              tickFormatter={(value) => `${value}k`}
            />
            <Tooltip />
            <Legend 
              verticalAlign="top" 
              height={36}
              iconType="circle"
              wrapperStyle={{ display: 'none' }}
            />
            
            {/* Total Leaked Records - Blue line */}
            {selectedSeverities.critical && (
              <Line
                type="monotone"
                dataKey="exposed"
                stroke="#3b82f6"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                name="Total Leaked Records"
              />
            )}
            
            {/* Critical - Red line */}
            {selectedSeverities.critical && (
              <Line
                type="monotone"
                dataKey="identified"
                stroke="#ef4444"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                name="Critical"
              />
            )}
            
            {/* Medium - Yellow line */}
            {selectedSeverities.medium && (
              <Line
                type="monotone"
                dataKey="resolved"
                stroke="#f59e0b"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                name="Medium"
              />
            )}
            
            {/* Low - Can add another line if you have data */}
            {selectedSeverities.low && trendData[0]?.low && (
              <Line
                type="monotone"
                dataKey="low"
                stroke="#10b981"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                name="Low"
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default TrendOverTime;