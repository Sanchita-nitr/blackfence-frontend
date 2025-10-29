// LeakedRecordsBreakdown.jsx (Updated)
import { useState, useEffect } from "react";
import { PieChart, Pie, Cell } from "recharts";
import PeriodDropdown from "../../../../core/components/PeriodDropdown";

function LeakedRecordsBreakdown({ onError }) {
  const [pieData, setPieData] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedSort, setSelectedSort] = useState("This Month");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const BASE_URL = "https://blackfence.test.saptanglabs.com/api/";

  const sortOptions = [
    { label: "Today", value: "today" },
    { label: "This Week", value: "this_week" },
    { label: "Last Week", value: "last_week" },
    { label: "This Month", value: "this_month" },
    { label: "Last Month", value: "last_month" },
    { label: "This Year", value: "this_year" },
    { label: "Last Year", value: "last_year" },
  ];

  useEffect(() => {
    const selectedOption = sortOptions.find((opt) => opt.label === selectedSort);
    if (selectedOption) {
      fetchLeaksBreakdown(selectedOption.value);
    }
  }, [selectedSort]);

  const fetchLeaksBreakdown = async (sort) => {
    try {
      setLoading(true);
      if (onError) onError(null);

      const res = await fetch(`${BASE_URL}v1/dashboard/get-leaks-breakdown`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sort: sort ?? "" }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();
      if (!data.success) throw new Error(data.message ?? "Failed");

      const colors = { CUSTOMER: "#3B82F6", EMPLOYEE: "#1E40AF" };
      const transformed = Object.entries(data.data.user_type).map(
        ([k, v]) => ({
          name: k,
          value: v,
          color: colors[k] ?? "#60A5FA",
        })
      );

      setPieData(transformed);
      setTotal(data.data.total_leaks);
    } catch (err) {
      console.error(err);
      if (onError)
        onError({
          component: "LeakedRecordsBreakdown",
          message: err.message,
          timestamp: new Date().toISOString(),
        });

      // fallback
      setPieData([
        { name: "CUSTOMER", value: 91.59, color: "#3B82F6" },
        { name: "EMPLOYEE", value: 8.41, color: "#1E40AF" },
      ]);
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

  const handlePeriodSelect = (period) => {
    setSelectedSort(period);
    setDropdownOpen(false);
  };

  if (loading) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-white rounded-lg shadow">
        <span className="text-gray-500">Loading...</span>
      </div>
    );
  }

  return (
    <div className="h-[380px] flex flex-col bg-white rounded-lg shadow p-6 border-2">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold">Leaks Breakdown</h2>
          <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">i</span>
          </div>
        </div>

        <PeriodDropdown
          isOpen={dropdownOpen}
          selectedPeriod={selectedSort}
          options={sortOptions}
          onToggle={() => setDropdownOpen((v) => !v)}
          onSelect={handlePeriodSelect}
          onClose={() => setDropdownOpen(false)}
        />
      </div>

      {/* Chart + Legend */}
      <div className="flex-1 flex items-start justify-between gap-6 mt-4">
        <div className="relative mt-2">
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
              {pieData.map((_, i) => (
                <Cell key={`cell-${i}`} fill={pieData[i].color} stroke="white" />
              ))}
            </Pie>
          </PieChart>

          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <div className="text-2xl font-bold">{total.toLocaleString()}</div>
            <div className="text-xs text-gray-500">Total Leaks</div>
          </div>
        </div>

        <div className="flex-1 space-y-3 mt-14">
          {pieData.map((e, i) => (
            <div key={i} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-sm"
                style={{ backgroundColor: e.color }}
              />
              <span className="text-sm text-gray-700">{e.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LeakedRecordsBreakdown;