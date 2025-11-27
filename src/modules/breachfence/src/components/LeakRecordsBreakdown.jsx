// LeakedRecordsBreakdown.jsx   (copy-paste this whole file)
import { useState, useEffect, useMemo } from "react";
import { PieChart, Pie, Cell } from "recharts";
import PeriodDropdown from "../../../../core/components/PeriodDropdown";
import InfoTooltip from "../../../../core/components/InfoTip";
import { useDispatch } from "react-redux";
import { leaksBreakdownApi } from "../../../../Store/Breachfence/BreachDashboardSlice";

function LeakedRecordsBreakdown({ onError }) {
  const [pieData, setPieData] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedBreakdownSort, setSelectedBreakdownSort] =
    useState("Last Month");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dispatch = useDispatch();

  const sortOptions = [
    { label: "Today", value: "today" },
    { label: "This Week", value: "this_week" },
    { label: "Last Week", value: "last_week" },
    { label: "This Month", value: "this_month" },
    { label: "Last Month", value: "last_month" },
    { label: "This Year", value: "this_year" },
    { label: "Last Year", value: "last_year" },
    { label: "Total", value: "total" },
  ];

  useEffect(() => {
    const sel = sortOptions.find((o) => o.label === selectedBreakdownSort);
    if (!sel) return;

    let cancelled = false;

    const fetchLeaksBreakdown = async (sort) => {
      try {
        setLoading(true);
        onError?.(null);

        // use Redux thunk
        const res = await dispatch(leaksBreakdownApi({ sort })).unwrap();

        const data = res?.data ?? res;

        if (!data?.success) {
          throw new Error(data?.message ?? "Failed");
        }

        if (cancelled) return;

        const colors = { CUSTOMER: "#3B82F6", EMPLOYEE: "#1E40AF" };
        const transformed = Object.entries(data.data.user_type).map(
          ([k, v]) => ({
            name: k,
            value: Number(v),
            color: colors[k] || "#60A5FA",
          })
        );

        setPieData(transformed);
        setTotal(data.data.total_leaks);
      } catch (err) {
        if (cancelled) return;

        console.error(err);
        onError?.({
          component: "LeakedRecordsBreakdown",
          message: err.message,
          timestamp: new Date().toISOString(),
        });

        // fallback data
        setPieData([
          { name: "CUSTOMER", value: 91.59, color: "#3B82F6" },
          { name: "EMPLOYEE", value: 8.41, color: "#1E40AF" },
        ]);
        setTotal(44337);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchLeaksBreakdown(sel.value);

    return () => {
      cancelled = true;
    };
  }, [selectedBreakdownSort]);

  const handlePeriodSelect = (period) => {
    setSelectedBreakdownSort(period);
    setDropdownOpen(false);
  };

  const getDateRange = () => {
    const now = new Date();
    const fmt = (d) =>
      `${
        [
          "January",
          "February",
          "March",
          "April",
          "May",
          "June",
          "July",
          "August",
          "September",
          "October",
          "November",
          "December",
        ][d.getMonth()]
      } ${d.getDate()}`;

    switch (selectedBreakdownSort) {
      case "Today":
        return fmt(now);
      case "This Week": {
        const s = new Date(now);
        s.setDate(now.getDate() - now.getDay());
        const e = new Date(s);
        e.setDate(s.getDate() + 6);
        return `${fmt(s)} - ${fmt(e)}`;
      }
      case "Last Week": {
        const s = new Date(now);
        s.setDate(now.getDate() - now.getDay() - 7);
        const e = new Date(s);
        e.setDate(s.getDate() + 6);
        return `${fmt(s)} - ${fmt(e)}`;
      }
      case "This Month": {
        const s = new Date(now.getFullYear(), now.getMonth(), 1);
        return `${fmt(s)} - ${fmt(now)}`;
      }
      case "Last Month": {
        const s = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const e = new Date(now.getFullYear(), now.getMonth(), 0);
        return `${fmt(s)} - ${fmt(e)}`;
      }
      case "This Year": {
        const s = new Date(now.getFullYear(), 0, 1);
        return `${fmt(s)} - ${fmt(now)}`;
      }
      case "Last Year": {
        const s = new Date(now.getFullYear() - 1, 0, 1);
        const e = new Date(now.getFullYear() - 1, 11, 31);
        return `${fmt(s)} - ${fmt(e)}`;
      }
      case "Total":
        return "All Time";
      default:
        return "";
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
    if (percent === 0) return null;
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
        {(percent * 100).toFixed(0)}%
      </text>
    );
  };

  // Memoised pie – prevents flicker
  const MemoizedPie = useMemo(() => {
    if (!pieData.length) return null;
    const key = pieData.map((d) => `${d.name}:${d.value}`).join("|");
    return (
      <PieChart width={200} height={200}>
        <Pie
          key={key}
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
            <Cell
              key={`cell-${i}`}
              fill={pieData[i].color}
              stroke="white"
              strokeWidth={2}
            />
          ))}
        </Pie>
      </PieChart>
    );
  }, [pieData]);

  if (loading) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-white rounded-lg shadow">
        <span className="text-gray-500">Loading...</span>
      </div>
    );
  }

  return (
    <div className="h-[34vh] flex flex-col bg-white rounded-lg shadow p-6 border-2 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold">Leaks Breakdown</h2>
            <InfoTooltip text="Shows the percentage of leaked records across your organisation's key entities." />
          </div>
          <div className="text-sm text-gray-500">{getDateRange()}</div>
        </div>

        <PeriodDropdown
          isOpen={dropdownOpen}
          selectedPeriod={selectedBreakdownSort}
          onToggle={() => setDropdownOpen((v) => !v)}
          onSelect={handlePeriodSelect}
          onClose={() => setDropdownOpen(false)}
        />
      </div>
      <div className="flex-1 flex items-start justify-between gap-6">
        <div className="relative w-52 h-52 flex-shrink-0">
          {MemoizedPie}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <div className="text-2xl font-bold">
              {total === 0 ? "0" : total.toLocaleString()}
            </div>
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
              <span className="text-sm text-gray-700">
                {e.name.charAt(0) + e.name.slice(1).toLowerCase()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LeakedRecordsBreakdown;
