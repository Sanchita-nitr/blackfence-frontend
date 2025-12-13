import React, { useState, useEffect } from "react";
import {
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Loader2,
  AlertCircle,
} from "lucide-react";

import InfoTooltip from "../../../../core/components/InfoTip";

const MiniLineChart = ({ path, color = "#3B82F6" }) => (
  <svg width="90" height="48" viewBox="0 0 90 48" className="ml-4">
    <path d={path} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const Dashboard = () => {
  const [kpi, setKpi] = useState({});
  const [vulnBreakdown, setVulnBreakdown] = useState({});
  const [mostVulnTarget, setMostVulnTarget] = useState({});
  const [activityFeed, setActivityFeed] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedChart, setSelectedChart] = useState("Most Common Vulnerability Tags");
  const [chartSelectorOpen, setChartSelectorOpen] = useState(false);

  const chartOptions = [
    "Most Common CVE IDs",
    "Most Common Vulnerability Tags",
    "Most Common IP Addresses",
    "Most Common Ports",
    "Most Common Technologies",
  ];

  const API_BASE = "http://34.180.30.199:9000/api/v1/perimeter-svc-1";

  const fetchAllData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [
        kpiRes,
        vulnRes,
        mostVulnRes,
        activityRes,
        chartRes,
      ] = await Promise.all([
        fetch(`${API_BASE}/dashboard/kpi-summary`).then(r => r.json()),
        fetch(`${API_BASE}/dashboard/vulnerability-breakdown`).then(r => r.json()),
        fetch(`${API_BASE}/dashboard/most-vulnerable-target?limit=1`).then(r => r.json()),
        fetch(`${API_BASE}/dashboard/activity-feed?limit=10`).then(r => r.json()),
        fetch(`${API_BASE}/dashboard/most-common-cve?limit=7`).then(r => r.json()),
      ]);

      setKpi(kpiRes || {});
      setVulnBreakdown(vulnRes || {});
      setMostVulnTarget(mostVulnRes?.result?.[0] || {});
      setActivityFeed(activityRes || []);

      const items = chartRes || [];
      setChartData(items.map(item => ({
        label: item.cve_id || item.tag || item.address || item.port || item.technology || item.date || "—",
        value: item.count || 0,
      })));
    } catch (err) {
      console.error(err);
      setError("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  useEffect(() => {
    const endpoints = {
      "Most Common CVE IDs": "/dashboard/most-common-cve",
      "Most Common Vulnerability Tags": "/dashboard/most-common-vuln-tags",
      "Most Common IP Addresses": "/dashboard/most-common-ip",
      "Most Common Ports": "/dashboard/most-common-port",
      "Most Common Technologies": "/dashboard/most-common-technology",
    };

    const path = endpoints[selectedChart];
    if (path) {
      fetch(`${API_BASE}${path}?limit=7`)
        .then(res => res.json())
        .then(items => {
          const data = (items || []).map(i => ({
            label: i.cve_id || i.tag || i.address || i.port?.toString() || i.technology || "—",
            value: i.count || 0,
          }));
          // Sort descending by count
          data.sort((a, b) => b.value - a.value);
          setChartData(data);
        })
        .catch(() => setChartData([]));
    }
  }, [selectedChart]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
        <p className="text-gray-700 mb-4">{error}</p>
        <button onClick={fetchAllData} className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Retry
        </button>
      </div>
    );
  }

  const maxChartValue = Math.max(...chartData.map(d => d.value), 1);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="border-b px-6 py-4 bg-gray-100">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">PerimeterFence Overview</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by Keywords"
                className="pl-10 pr-4 py-2.5 w-64 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button className="p-2.5 border rounded-lg hover:bg-gray-50">
              <Filter className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex items-center gap-3 text-sm text-gray-600">
              <span>1-50 of 1137</span>
              <div className="flex gap-1">
                <button className="p-1.5 rounded hover:bg-gray-100"><ChevronLeft className="w-4 h-4" /></button>
                <button className="p-1.5 rounded hover:bg-gray-100"><ChevronRight className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* KPI Summary */}
        <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
          <div className="p-6 border-b bg-gray-50/50">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold text-gray-800">KPI Summary</h3>
              <InfoTooltip content="Key performance indicators for the selected period" />
            </div>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="text-sm font-medium text-gray-600 mb-3">Total Targets</div>
                <div className="flex items-end justify-between">
                  <div className="text-3xl font-bold text-gray-900">{kpi.total_targets || 0}</div>
                  {/* <MiniLineChart path="M0,25 Q20,15 40,30 T70,20 L90,23" /> */}
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="text-sm font-medium text-gray-600 mb-3">Total Subdomains</div>
                <div className="flex items-end justify-between">
                  <div className="text-3xl font-bold text-gray-900">{kpi.total_subdomains || 0}</div>
                  {/* <MiniLineChart path="M0,28 Q25,18 50,25 T80,22 L90,26" color="#10B981" /> */}
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="text-sm font-medium text-gray-600 mb-3">Total Endpoints</div>
                <div className="flex items-end justify-between">
                  <div className="text-3xl font-bold text-gray-900">{kpi.total_endpoints || 0}</div>
                  {/* <MiniLineChart path="M0,20 Q30,35 60,22 T85,28 L90,25" color="#F59E0B" /> */}
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="text-sm font-medium text-gray-600 mb-3">Total Vulnerabilities</div>
                <div className="flex items-end justify-between">
                  <div className="text-3xl font-bold text-gray-900">{Math.round(kpi.total_vulnerabilities || 0)}</div>
                  {/* <MiniLineChart path="M0,28 Q20,35 45,18 T75,25 L90,22" color="#EF4444" /> */}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Feed + Geo Map */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl border shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold text-gray-800">Activity Feed</h3>
                <InfoTooltip content="Recent malicious activity" />
              </div>
            </div>
            <div className="space-y-4">
              {activityFeed.slice(0, 4).map((item, i) => (
                <div key={i} className="flex justify-between p-3 rounded-lg hover:bg-gray-50 transition">
                  <div>
                    <div className="font-medium text-gray-900">{item.title}</div>
                    <div className="text-sm text-blue-600">{item.name?.replace(/_/g, " ").toUpperCase()}</div>
                  </div>
                  <div className="text-sm text-gray-500">
                    {new Date(item.time).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-xl border shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold text-gray-800">Geographical Distribution of Assets</h3>
                <InfoTooltip content="Asset distribution by country" />
              </div>
            </div>
            <div className="relative h-96 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center text-gray-400">
              [World Map — Data will appear here]
            </div>
          </div>
        </div>

        {/* Vulnerability Breakdown + Most Vulnerable Target */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl border shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold text-gray-800">Vulnerability Breakdown</h3>
                <InfoTooltip content="Severity distribution" />
              </div>
            </div>
            <div className="flex flex-col items-center mt-8">
              <div className="relative w-44 h-44">
                <svg viewBox="0 0 36 36" className="-rotate-90">
                  <circle cx="18" cy="18" r="15.915" stroke="#f3f4f6" strokeWidth="4" fill="none" />
                  {(() => {
                    const total = vulnBreakdown.total || 1;
                    let offset = 0;
                    const segments = [
                      { label: "Critical", count: vulnBreakdown.critical || 0, color: "#ec4899" },
                      { label: "High",     count: vulnBreakdown.high || 0,     color: "#ef4444" },
                      { label: "Medium",   count: vulnBreakdown.medium || 0,   color: "#eab308" },
                      { label: "Low",      count: vulnBreakdown.low || 0,      color: "#10b981" },
                      { label: "Info",     count: vulnBreakdown.info || 0,     color: "#60a5fa" },
                    ];

                    return segments.map((seg) => {
                      const percent = (seg.count / total) * 100;
                      const dash = `${percent} ${100 - percent}`;
                      const currentOffset = offset;
                      offset += percent;
                      return (
                        <circle
                          key={seg.label}
                          cx="18"
                          cy="18"
                          r="15.915"
                          stroke={seg.color}
                          strokeWidth="4"
                          strokeDasharray={dash}
                          strokeDashoffset={-currentOffset}
                          fill="none"
                          className="hover:stroke-[5] transition-all cursor-pointer"
                        />
                      );
                    });
                  })()}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-3xl font-bold text-gray-900">{vulnBreakdown.total || 0}</div>
                  <div className="text-sm text-gray-500">Total</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-xl border shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold text-gray-800">Most Vulnerable Target</h3>
                <InfoTooltip content="Target with highest vulnerability count over time" />
              </div>
            </div>
            <div className="text-center py-12">
              <div className="text-6xl font-bold text-pink-600 mb-4">
                {mostVulnTarget.vuln_count || 0}
              </div>
              <div className="text-lg text-gray-600">
                {mostVulnTarget.name || "Unknown Target"}
              </div>
            </div>
          </div>
        </div>

        {/* Exposure Analytics - Horizontal Bar Chart (Exact Match to Screenshot) */}
        <div className="bg-white rounded-xl border shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-gray-900">Exposure Analytics</h2>
              <InfoTooltip content="Detailed exposure insights" />
            </div>
            <div className="relative">
              <button
                onClick={() => setChartSelectorOpen(!chartSelectorOpen)}
                className="flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-medium hover:bg-gray-50 transition"
              >
                {selectedChart}
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {chartSelectorOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-xl border z-50">
                  {chartOptions.map(option => (
                    <button
                      key={option}
                      onClick={() => {
                        setSelectedChart(option);
                        setChartSelectorOpen(false);
                      }}
                      className="w-full px-4 py-3 text-left text-sm hover:bg-gray-50 transition"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-8">
            {chartData.length === 0 ? (
              <div className="text-center py-20 text-gray-500">No data available</div>
            ) : (
              <div className="space-y-6">
                {/* Y-axis: Count label */}
                <div className="flex items-center">
                  <div className="w-32 text-sm font-medium text-gray-700 text-right pr-8">Count</div>
                  <div className="flex-1 relative">
                    <div className="absolute inset-0 flex justify-between pointer-events-none">
                      {[0, 1, 2, 3, 4].map(i => (
                        <div key={i} className="border-l border-gray-200 h-4" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Horizontal Bars */}
                {chartData.map((item, index) => {
                  const percentage = maxChartValue > 0 ? (item.value / maxChartValue) * 100 : 0;

                  return (
                    <div key={index} className="flex items-center group">
                      {/* Label (e.g., CVE ID, Port, IP) */}
                      <div
                        className="w-32 text-sm font-medium text-gray-800 text-right pr-8 truncate"
                        title={item.label}
                      >
                        {item.label}
                      </div>

                      {/* Bar */}
                      <div className="flex-1 relative h-12">
                        {/* Background track */}
                        <div className="absolute inset-y-0 left-0 right-0 bg-gray-100 rounded-lg" />

                        {/* Filled bar */}
                        <div
                          className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-600 to-blue-500 rounded-lg shadow-sm transition-all duration-500 hover:from-blue-700 hover:to-blue-600 flex items-center justify-end pr-4 text-white font-semibold text-sm"
                          style={{ width: `${Math.max(percentage, 2)}%` }}
                        >
                          {percentage > 25 && item.value.toLocaleString()}
                        </div>

                        {/* Tooltip */}
                        <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 opacity-0 group-hover:opacity-100 bg-gray-900 text-white text-xs px-3 py-2 rounded whitespace-nowrap transition-opacity z-10 pointer-events-none">
                          {item.label}: {item.value.toLocaleString()}
                        </div>
                      </div>

                      {/* Count outside when bar is small */}
                      {percentage <= 25 && (
                        <div className="w-24 pl-4 text-sm font-semibold text-gray-900">
                          {item.value.toLocaleString()}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* X-axis Title */}
          <div className="mt-10 text-center">
            <span className="text-sm font-medium text-gray-700">
              {selectedChart.replace("Most Common ", "")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;