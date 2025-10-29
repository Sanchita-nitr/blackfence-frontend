import { useState, useEffect } from "react";
import { PieChart, Pie, Cell } from "recharts";

function LeakedRecordsBreakdown({ onError }) {
  const [pieData, setPieData] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedSort, setSelectedSort] = useState("this_year");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // const BASE_URL = import.meta.env.VITE_REACT_URL;
  const BASE_URL = "https://blackfence.test.saptanglabs.com/api/";

  useEffect(() => {
    fetchLeaksBreakdown(selectedSort);
  }, [selectedSort]);

  const fetchLeaksBreakdown = async (sort) => {
    try {
      setLoading(true);
      if (onError) onError(null);

      const response = await fetch(
        `${BASE_URL}v1/dashboard/get-leaks-breakdown`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            sort: sort || "",
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || "Failed to retrieve breakdown");
      }

      const colors = {
        CUSTOMER: "#3B82F6",
        EMPLOYEE: "#1E40AF",
      };

      const userTypeData = data.data.user_type;
      const transformedData = Object.entries(userTypeData).map(
        ([key, value]) => ({
          name: key,
          value: value,
          color: colors[key] || "#60A5FA",
        })
      );

      setPieData(transformedData);
      setTotal(data.data.total_leaks);
    } catch (err) {
      console.error("Error fetching leaks breakdown:", err);
      if (onError) {
        onError({
          component: "LeakedRecordsBreakdown",
          message: err.message,
          timestamp: new Date().toISOString(),
        });
      }

      // fallback
      const fallbackData = [
        { name: "CUSTOMER", value: 91.59, color: "#3B82F6" },
        { name: "EMPLOYEE", value: 8.41, color: "#1E40AF" },
      ];
      setPieData(fallbackData);
      setTotal(44337);
    } finally {
      setLoading(false);
    }
  };

  const renderCustomLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
  }) => {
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

  const sortOptions = [
    { label: "Today", value: "today" },
    { label: "This Week", value: "this_week" },
    { label: "Last Week", value: "last_week" },
    { label: "This Month", value: "this_month" },
    { label: "Last Month", value: "last_month" },
    { label: "This Year", value: "this_year" },
    { label: "Last Year", value: "last_year" },
  ];

  if (loading) {
    return (
      <div
        className="bg-white shadow rounded-lg p-6 flex items-center justify-center"
        style={{ height: "360px" }}
      >
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div
      className="bg-white shadow rounded-lg p-6"
      style={{
        borderRadius: "10px",
        // opacity: 1,
        // padding: "24px",
        height: "360px",
        // width:"410px",
       
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6 relative">
        <div className="flex items-center">
          <h2 className="text-base font-semibold">Leaks Breakdown</h2>
          <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">i</span>
          </div>
        </div>

        {/* Sort Dropdown */}
        <div className="relative">
          <button
            className="px-3 py-1 border border-blue-500 text-blue-600 text-sm rounded flex items-center gap-1"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            {sortOptions.find((s) => s.value === selectedSort)?.label} ▼
          </button>
          {dropdownOpen && (
            <div className="absolute right-0 mt-1 bg-white border border-gray-200 shadow-lg rounded w-40 z-10">
              {sortOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    setSelectedSort(option.value);
                    setDropdownOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2 text-sm hover:bg-blue-50 ${
                    selectedSort === option.value
                      ? "text-blue-600 font-semibold"
                      : "text-gray-700"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Chart */}
      <div className="flex items-start justify-between gap-6">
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
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  stroke="white"
                  strokeWidth={0}
                />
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
