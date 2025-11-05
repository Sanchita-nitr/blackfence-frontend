import React, { useState, useEffect } from "react";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis
} from "recharts";
import PeriodDropdown from "../../../../core/components/PeriodDropdown";
import InfoTooltip from "../../../../core/components/InfoTip";

const API_URL = 'https://blackfence.test.saptanglabs.com/api/brandfence/v1/dashboard/get-threat-landscape';
const PIE_COLORS = ['#3B82F6', '#93C5FD', '#FDE68A', '#86EFAC', '#34D399', '#FCA5A5', '#F97316'];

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
        margin={{ left: 10, right: 20, top: 5, bottom: 5 }}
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
        <Bar dataKey="critical" stackId="a" fill="#F87171" />
        <Bar dataKey="high"     stackId="a" fill="#FDE047" />
        <Bar dataKey="medium"   stackId="a" fill="#93C5FD" />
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
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("This Month"); // matches dropdown labels

  // ---------- Helper: format date range (same as GlobalLeakSummary) ----------
  const getDateRange = () => {
    const now = new Date();
    const formatDate = (date) => {
      const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
      ];
      return `${months[date.getMonth()]} ${date.getDate()}`;
    };

    switch (selectedPeriod) {
      case "Today":
        return formatDate(now);
      case "This Week": {
        const start = new Date(now);
        start.setDate(now.getDate() - now.getDay());
        const end = new Date(start);
        end.setDate(start.getDate() + 6);
        return `${formatDate(start)} - ${formatDate(end)}`;
      }
      case "Last Week": {
        const start = new Date(now);
        start.setDate(now.getDate() - now.getDay() - 7);
        const end = new Date(start);
        end.setDate(start.getDate() + 6);
        return `${formatDate(start)} - ${formatDate(end)}`;
      }
      case "This Month": {
        const start = new Date(now.getFullYear(), now.getMonth(), 1);
        return `${formatDate(start)} - ${formatDate(now)}`;
      }
      case "Last Month": {
        const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const end = new Date(now.getFullYear(), now.getMonth(), 0);
        return `${formatDate(start)} - ${formatDate(end)}`;
      }
      case "This Year": {
        const start = new Date(now.getFullYear(), 0, 1);
        return `${formatDate(start)} - ${formatDate(now)}`;
      }
      case "Last Year": {
        const start = new Date(now.getFullYear() - 1, 0, 1);
        const end = new Date(now.getFullYear() - 1, 11, 31);
        return `${formatDate(start)} - ${formatDate(end)}`;
      }
      case "Total":
        return "All Time";
      default:
        return "";
    }
  };

  // ---------- API CALL ----------
  const fetchThreatData = async (periodLabel) => {
    setLoading(true);
    setError(null);
    try {
      const sortKey = periodLabel.toLowerCase().replace(" ", "_"); // e.g. "last_month"
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Accept": "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ sort: sortKey }),
      });
      const json = await res.json();

      if (!json.success || !json.data) throw new Error(json.message || "Failed");

      // Pie data
      setPieData(
        json.data.threats_by_category.map(c => ({
          category: c.category,
          count: c.count,
        }))
      );

      // Bar data
      setBarData(
        json.data.threats_by_source_platform.map(p => ({
          platform:
            p.platform === "FB" ? "Facebook" :
            p.platform === "Twitter" ? "Twitter/X" : p.platform,
          critical: p.critical,
          high: p.high,
          medium: p.medium,
          low: p.low,
        }))
      );

      // If API returns startDate/endDate → use them
      const { startDate, endDate } = json.data;
      if (startDate && endDate) {
        const fmt = (d) => new Date(d).toLocaleDateString(undefined, { month: "short", day: "numeric" });
        // setPeriodLabel(`${fmt(startDate)} – ${fmt(endDate)}`);
        // → But we prefer the computed range from dropdown
      }
    } catch (e) {
      setError(e.message);
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  // ---------- Handlers ----------
  const handlePeriodSelect = (period) => {
    setSelectedPeriod(period);
    setDropdownOpen(false);
    fetchThreatData(period);
  };

  // ---------- Initial load ----------
  useEffect(() => {
    fetchThreatData(selectedPeriod);
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="mx-auto max-w-7xl">
        <div className="bg-white rounded-lg shadow-sm p-6">

          {/* ---------- Header (same style as GlobalLeakSummary) ---------- */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-semibold text-gray-900">Threat Landscape</h2>
                <InfoTooltip text="Overview of threats across categories and source platforms." />
              </div>
              <div className="text-sm text-gray-500">{getDateRange()}</div>
            </div>

            <PeriodDropdown
              isOpen={dropdownOpen}
              selectedPeriod={selectedPeriod}
              onToggle={() => setDropdownOpen(v => !v)}
              onSelect={handlePeriodSelect}
              onClose={() => setDropdownOpen(false)}
            />
          </div>

          {/* ---------- Loading ---------- */}
          {loading && (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
            </div>
          )}

          {/* ---------- Error ---------- */}
          {error && (
            <div className="text-red-600 text-center p-4 bg-red-50 rounded-md mb-4">
              Error: {error}
            </div>
          )}

          {/* ---------- Charts ---------- */}
          {!loading && !error && (pieData.length || barData.length) && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {pieData.length && <ThreatLandscapePie data={pieData} />}
              {barData.length && <ThreatSourceBar data={barData} />}
            </div>
          )}

          {/* ---------- Empty ---------- */}
          {!loading && !error && !pieData.length && !barData.length && (
            <div className="text-gray-500 text-center p-8">No threat data available.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ThreatLandscape;