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

// react-simple-maps imports
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from "react-simple-maps";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// GeoHeatmap Component - Integrated into Dashboard
const GeoHeatmap = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredCountry, setHoveredCountry] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Replace this with your real API call when ready
        // const response = await getGeoDistribution();
        // setData(response.success ? response.data : []);

        // Mock data for immediate visualization
        const mockData = [
          { country: "us", request_count: 142500 },
          { country: "cn", request_count: 118000 },
          { country: "in", request_count: 89000 },
          { country: "ru", request_count: 72000 },
          { country: "br", request_count: 55000 },
          { country: "de", request_count: 42000 },
          { country: "fr", request_count: 38000 },
          { country: "gb", request_count: 34000 },
          { country: "tr", request_count: 29000 },
          { country: "id", request_count: 24000 },
          { country: "jp", request_count: 19000 },
          { country: "ca", request_count: 16000 },
        ];
        setData(mockData);
      } catch (error) {
        console.error("Failed to fetch geo distribution:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Mapping Natural Earth numeric ID to ISO alpha-2 codes
  const numericIdToAlpha2 = {
    "840": "us", "124": "ca", "484": "mx", "76": "br", "32": "ar",
    "826": "gb", "250": "fr", "276": "de", "724": "es", "380": "it",
    "620": "pt", "616": "pl", "643": "ru", "792": "tr", "804": "ua",
    "752": "se", "578": "no", "156": "cn", "356": "in", "392": "jp",
    "410": "kr", "360": "id", "764": "th", "682": "sa", "818": "eg",
    "710": "za", "36": "au", "554": "nz",
  };

  const countryNames = {
    us: "United States",
    cn: "China",
    in: "India",
    ru: "Russia",
    br: "Brazil",
    de: "Germany",
    fr: "France",
    gb: "United Kingdom",
    tr: "Turkey",
    id: "Indonesia",
    jp: "Japan",
    ca: "Canada",
    es: "Spain",
    it: "Italy",
    pt: "Portugal",
    pl: "Poland",
  };

  const getColor = (geoId) => {
    const code = numericIdToAlpha2[geoId];
    if (!code) return "#e5e7eb";

    const country = data.find((d) => d.country.toLowerCase() === code.toLowerCase());
    if (!country) return "#e5e7eb";

    const max = Math.max(...data.map((d) => d.request_count), 1);
    const intensity = country.request_count / max;

    if (intensity > 0.8) return "#1e40af";
    if (intensity > 0.6) return "#2563eb";
    if (intensity > 0.4) return "#3b82f6";
    if (intensity > 0.2) return "#60a5fa";
    return "#93c5fd";
  };

  const formatNumber = (num) => num.toLocaleString();

  const hoveredData = hoveredCountry
    ? data.find((d) => d.country.toLowerCase() === hoveredCountry.toLowerCase())
    : null;

  if (loading) {
    return (
      <div className="h-96 flex items-center justify-center bg-gray-100 rounded-lg">
        <div className="text-gray-500">Loading geographic data...</div>
      </div>
    );
  }

  return (
    <div className="h-96 bg-gray-50 rounded-lg overflow-hidden relative">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 145,
          center: [0, 20],
        }}
      >
        <ZoomableGroup zoom={1}>
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const fillColor = getColor(geo.id);
                const code = numericIdToAlpha2[geo.id];
                const hasData = code && data.some((d) => d.country.toLowerCase() === code.toLowerCase());

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={fillColor}
                    stroke="#ffffff"
                    strokeWidth={0.5}
                    style={{
                      default: { outline: "none" },
                      hover: {
                        fill: fillColor === "#e5e7eb" ? "#d1d5db" : fillColor,
                        outline: "none",
                        opacity: 0.8,
                        filter: "brightness(0.9)",
                        cursor: hasData ? "pointer" : "default",
                      },
                      pressed: { outline: "none" },
                    }}
                    onMouseEnter={() => {
                      if (hasData) setHoveredCountry(code);
                    }}
                    onMouseLeave={() => setHoveredCountry(null)}
                  />
                );
              })
            }
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>

      {/* Hover Tooltip */}
      {hoveredData && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white px-5 py-3 rounded-lg shadow-xl border border-gray-200 z-10 whitespace-nowrap">
          <div className="font-bold text-gray-900">
            {countryNames[hoveredCountry.toLowerCase()] || hoveredCountry.toUpperCase()}
          </div>
          <div className="text-sm text-gray-600 mt-1">
            {formatNumber(hoveredData.request_count)} assets/requests
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-white px-4 py-2 rounded-lg shadow-md border border-gray-200 text-xs">
        <span className="text-gray-700 font-medium">Asset Density:</span>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-200 rounded"></div>
          <span>Low</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded"></div>
          <span>Medium</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-800 rounded"></div>
          <span>High</span>
        </div>
      </div>
    </div>
  );
};

// TargetInformation Component (unchanged)
const TargetInformation = () => {
  const [activeTab, setActiveTab] = useState("Domain Info");

  const tabs = [
    "Domain Info",
    "Whois",
    "DNS Records",
    "Historical IPs",
    "Related Domains",
    "Related TLDs",
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "Domain Info":
        return (
          <>
            <div className="text-red-600 text-sm mb-6">
              WHOIS record has not been fetched. would you like to fetch it now?
            </div>

            <div className="grid grid-cols-3 gap-8 text-sm">
              <div>
                <div className="text-gray-500 mb-1">Domains</div>
                <div className="font-medium">vivifin.com</div>
              </div>
              <div>
                <div className="text-gray-500 mb-1">Dnssec</div>
                <div className="font-medium">vivifin.com</div>
              </div>
              <div>
                <div className="text-gray-500 mb-1">Geolocation</div>
                <div className="font-medium">India</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-8 text-sm mt-8">
              <div>
                <div className="text-gray-500 mb-1">Created</div>
                <div className="font-medium">—</div>
              </div>
              <div>
                <div className="text-gray-500 mb-1">Updated</div>
                <div className="font-medium">19/08/2022</div>
              </div>
              <div>
                <div className="text-gray-500 mb-1">Expires</div>
                <div className="font-medium">19/08/2025</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-8 text-sm mt-8">
              <div>
                <div className="text-gray-500 mb-1">Register Name</div>
                <div className="font-medium">—</div>
              </div>
              <div>
                <div className="text-gray-500 mb-1">Register Phone</div>
                <div className="font-medium">9004561231</div>
              </div>
              <div>
                <div className="text-gray-500 mb-1">Register Email</div>
                <div className="font-medium">email.com</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-8 text-sm mt-8">
              <div>
                <div className="text-gray-500 mb-1">Username</div>
                <div className="font-medium">—</div>
              </div>
            </div>
          </>
        );

      case "Whois":
        return (
          <div className="text-center py-12 text-gray-500">
            Whois information will appear here once fetched.
          </div>
        );

      default:
        return (
          <div className="text-center py-12 text-gray-500">
            No data available for {activeTab}
          </div>
        );
    }
  };

  return (
    <div className="bg-white rounded-xl border shadow-sm overflow-y-auto h-[415px]">
      <div className="bg-blue-50 px-6 py-3 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-lg font-semibold text-gray-800">Target Information</span>
          <InfoTooltip content="Detailed domain and WHOIS information" />
        </div>
      </div>

      <div className="flex">
        <div className="w-48 border-r border-gray-200 bg-gray-50">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full text-left px-6 py-3 text-sm font-medium transition-colors ${
                activeTab === tab
                  ? "bg-blue-50 text-blue-700 border-r-4 border-blue-600"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex-1 p-8">
          {activeTab === "Domain Info" && (
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded">
                Domain Info
              </span>
            </div>
          )}
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

// Main Dashboard Component
const Dashboard = () => {
  const [kpi, setKpi] = useState({});
  const [vulnBreakdown, setVulnBreakdown] = useState({});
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
        activityRes,
        chartRes,
      ] = await Promise.all([
        fetch(`${API_BASE}/dashboard/kpi-summary`).then(r => r.json()),
        fetch(`${API_BASE}/dashboard/vulnerability-breakdown`).then(r => r.json()),
        fetch(`${API_BASE}/dashboard/activity-feed?limit=10`).then(r => r.json()),
        fetch(`${API_BASE}/dashboard/most-common-cve?limit=7`).then(r => r.json()),
      ]);

      setKpi(kpiRes || {});
      setVulnBreakdown(vulnRes || {});
      setActivityFeed(activityRes || []);

      const items = chartRes || [];
      setChartData(items.map(item => ({
        label: item.cve_id || item.tag || item.address || item.port || item.technology || "—",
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
  const tickStep = Math.max(1, Math.round(maxChartValue / 20) * 5);
  const tickValues = [];
  for (let i = 0; i <= maxChartValue; i += tickStep) {
    tickValues.push(i);
  }
  if (tickValues[tickValues.length - 1] < maxChartValue) {
    tickValues.push(Math.ceil(maxChartValue / tickStep) * tickStep);
  }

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
                <div className="text-3xl font-bold text-gray-900">{kpi.total_targets || 0}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="text-sm font-medium text-gray-600 mb-3">Total Subdomains</div>
                <div className="text-3xl font-bold text-gray-900">{kpi.total_subdomains || 0}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="text-sm font-medium text-gray-600 mb-3">Total Endpoints</div>
                <div className="text-3xl font-bold text-gray-900">{kpi.total_endpoints || 0}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="text-sm font-medium text-gray-600 mb-3">Total Vulnerabilities</div>
                <div className="text-3xl font-bold text-gray-900">{Math.round(kpi.total_vulnerabilities || 0)}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Feed + Geographical Distribution */}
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
            <GeoHeatmap />
          </div>
        </div>

        {/* Vulnerability Breakdown + Target Information */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl border shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold text-gray-800">Vulnerability Breakdown</h3>
                <InfoTooltip content="Severity distribution" />
              </div>
            </div>

            <div className="flex flex-col items-center">
              <div className="relative w-56 h-56 mt-4">
                <svg viewBox="0 0 36 36" className="-rotate-90">
                  <circle cx="18" cy="18" r="15.915" stroke="#f3f4f6" strokeWidth="4" fill="none" />
                  {(() => {
                    const total = vulnBreakdown.total || 1;
                    let offset = 0;
                    const segments = [
                      { label: "Critical", count: vulnBreakdown.critical || 0, color: "#ec4899" },
                      { label: "High", count: vulnBreakdown.high || 0, color: "#ef4444" },
                      { label: "Medium", count: vulnBreakdown.medium || 0, color: "#eab308" },
                      { label: "Low", count: vulnBreakdown.low || 0, color: "#10b981" },
                      { label: "Info", count: vulnBreakdown.info || 0, color: "#60a5fa" },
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

                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <div className="text-4xl font-bold text-gray-900">{vulnBreakdown.total || 0}</div>
                  <div className="text-sm text-gray-500">Total</div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3">
                {[
                  { label: "Critical", count: vulnBreakdown.critical || 0, color: "#ec4899" },
                  { label: "High", count: vulnBreakdown.high || 0, color: "#ef4444" },
                  { label: "Medium", count: vulnBreakdown.medium || 0, color: "#eab308" },
                  { label: "Low", count: vulnBreakdown.low || 0, color: "#10b981" },
                  { label: "Info", count: vulnBreakdown.info || 0, color: "#60a5fa" },
                ].map((seg) => (
                  <div key={seg.label} className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: seg.color }} />
                    <span className="text-sm font-medium text-gray-700">{seg.label}</span>
                    <span className="text-sm font-bold text-gray-900">({seg.count})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <TargetInformation />
          </div>
        </div>

        {/* Exposure Analytics - UPDATED SECTION */}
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
            <div className="space-y-6">
              {/* Header: Count label + tick marks (always visible) */}
              <div className="flex items-center">
                <div className="w-32 text-sm font-medium text-gray-700 text-right pr-8">Count</div>
                <div className="flex-1 relative">
                  <div className="absolute inset-0 flex justify-between pointer-events-none">
                    {tickValues.map((tick, i) => (
                      <div key={i} className="border-l border-gray-200 h-4" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Bars */}
              {chartData.length === 0 ? (
                <div className="text-center py-20 text-gray-500">
                  No data available for {selectedChart}
                </div>
              ) : (
                chartData.map((item, index) => {
                  const percentage = maxChartValue > 0 ? (item.value / maxChartValue) * 100 : 0;

                  return (
                    <div key={index} className="flex items-center group">
                      <div
                        className="w-32 text-sm font-medium text-gray-800 text-right pr-8 truncate"
                        title={item.label}
                      >
                        {item.label}
                      </div>

                      <div className="flex-1 relative h-12">
                        {/* Background track */}
                        <div className="absolute inset-y-0 left-0 right-0 bg-gray-100 rounded-full" />

                        {/* Filled bar - thinner and rounded */}
                        <div
                          className="absolute inset-y-1.5 left-0 bg-gradient-to-r from-blue-600 to-blue-500 rounded-full shadow-sm transition-all duration-500 hover:from-blue-700 hover:to-blue-600 flex items-center justify-end pr-4 text-white font-semibold text-sm"
                          style={{ width: `${Math.max(percentage, 2)}%` }}
                        >
                          {percentage > 30 && item.value.toLocaleString()}
                        </div>

                        {/* Tooltip */}
                        <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 opacity-0 group-hover:opacity-100 bg-gray-900 text-white text-xs px-3 py-2 rounded whitespace-nowrap transition-opacity z-10 pointer-events-none">
                          {item.label}: {item.value.toLocaleString()}
                        </div>
                      </div>

                      {/* Value outside when bar is short */}
                      {percentage <= 30 && (
                        <div className="w-24 pl-4 text-sm font-semibold text-gray-900">
                          {item.value.toLocaleString()}
                        </div>
                      )}
                    </div>
                  );
                })
              )}

              {/* Bottom tick labels (always visible) */}
              <div className="flex items-center mt-6">
                <div className="w-32" />
                <div className="flex-1 relative">
                  <div className="flex justify-between text-xs text-gray-600">
                    {tickValues.map((tick) => (
                      <span key={tick}>{tick.toLocaleString()}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Chart title at bottom */}
          <div className="mt-6 text-center">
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