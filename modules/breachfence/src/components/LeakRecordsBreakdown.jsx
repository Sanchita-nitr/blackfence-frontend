import { useState, useEffect } from 'react';
import { PieChart, Pie, Cell } from 'recharts';

function LeakedRecordsBreakdown({ onError }) {
  const [pieData, setPieData] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('This week');

  useEffect(() => {
    fetchLeaksBreakdown();
  }, []);

  const fetchLeaksBreakdown = async () => {
    try {
      setLoading(true);
      if (onError) onError(null); // Clear previous errors

      const response = await fetch('http://blackfence.test.saptanglabs.com/api/v1/dashboard/get-leaks-breakdown', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sort: '',
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Check if response is successful
      if (!data.success) {
        throw new Error(data.message || 'Failed to retrieve breakdown');
      }

      // Transform API data to match the component's structure
      const colors = {
        CUSTOMER: '#3B82F6', // Blue for Customers
        EMPLOYEE: '#1E40AF', // Darker blue for Employees
      };

      const userTypeData = data.data.user_type;
      const transformedData = Object.entries(userTypeData).map(([key, value]) => ({
        name: key,
        value: value, // Already in percentage (91.59, 8.41)
        color: colors[key] || '#60A5FA',
      }));

      setPieData(transformedData);
      setTotal(data.data.total_leaks); // Use total_leaks from API response (e.g., 44337)
    } catch (err) {
      console.error('Error fetching leaks breakdown:', err);

      // Pass error to parent component
      if (onError) {
        onError({
          component: 'LeakedRecordsBreakdown',
          message: err.message,
          timestamp: new Date().toISOString(),
        });
      }

      // Fallback to sample data
      const fallbackData = [
        { name: 'CUSTOMER', value: 91.59, color: '#3B82F6' },
        { name: 'EMPLOYEE', value: 8.41, color: '#1E40AF' },
      ];
      setPieData(fallbackData);
      setTotal(44337); // Fallback total_leaks value
    } finally {
      setLoading(false);
    }
  };

  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor="middle"
        dominantBaseline="central"
        className="font-semibold text-sm"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  if (loading) {
    return (
      <div className="bg-white shadow rounded-lg p-6 flex items-center justify-center" style={{ height: '360px' }}>
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div
      className="bg-white shadow rounded-lg p-6"
      style={{
        borderRadius: '10px',
        opacity: 1,
        padding: '24px',
        height: '360px',
      }}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold">Leaks Breakdown</h2>
          <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">i</span>
          </div>
        </div>
        <button
          className="px-3 py-1 border border-blue-500 text-blue-600 text-sm rounded"
          onClick={() => {
            /* Add dropdown logic if needed */
          }}
        >
          {selectedPeriod} ▼
        </button>
      </div>

      <div className="flex items-start justify-between gap-6">
        {/* Pie Chart with Labels */}
        <div className="relative flex-shrink-0 mt-2">
          <PieChart width={200} height={200}>
            <Pie
              data={pieData}
              cx={100}
              cy={100}
              innerRadius={55}
              outerRadius={85}
              paddingAngle={5}
              dataKey="value"
              startAngle={90}
              endAngle={450}
              label={renderCustomLabel}
              labelLine={false}
              cornerRadius={8}
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="white" strokeWidth={0} />
              ))}
            </Pie>
          </PieChart>
          <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
            <div className="text-2xl font-bold">{total.toLocaleString()}</div>
            <div className="text-xs text-gray-500">Total Leaks</div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 space-y-3 mt-14">
          {pieData.map((entry, index) => (
            <div key={index} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-sm flex-shrink-0"
                style={{ backgroundColor: entry.color }}
              ></div>
              <span className="text-sm text-gray-700">{entry.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LeakedRecordsBreakdown;