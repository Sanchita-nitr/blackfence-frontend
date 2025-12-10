// Dashboard.tsx
import React, { useState } from "react";
import {
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Info,
} from "lucide-react";

import InfoTooltip from "../../../../core/components/InfoTip";
import PeriodDropdown from "../../../../core/components/PeriodDropdown";

// Mini Line Chart
const MiniLineChart = ({ path, color = "#3B82F6" }) => (
  <svg width="90" height="48" viewBox="0 0 90 48" className="ml-4">
    <path d={path} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const Dashboard = () => {
  // Period states for each section
  const [kpiPeriod, setKpiPeriod] = useState("Last Week");
  const [kpiOpen, setKpiOpen] = useState(false);

  const [activityPeriod, setActivityPeriod] = useState("Last Week");
  const [activityOpen, setActivityOpen] = useState(false);

  const [geoPeriod, setGeoPeriod] = useState("Last Week");
  const [geoOpen, setGeoOpen] = useState(false);

  const [vulnPeriod, setVulnPeriod] = useState("Last Week");
  const [vulnOpen, setVulnOpen] = useState(false);

  const [mostVulnPeriod, setMostVulnPeriod] = useState("Last Week");
  const [mostVulnOpen, setMostVulnOpen] = useState(false);

  const [securityPeriod, setSecurityPeriod] = useState("Last Week");
  const [securityOpen, setSecurityOpen] = useState(false);

  const [chartPeriod, setChartPeriod] = useState("Last Week");
  const [chartOpen, setChartOpen] = useState(false);

  // Your existing chart selector dropdown
  const [selectedChart, setSelectedChart] = useState("Most Common CVE IDs");
  const [chartSelectorOpen, setChartSelectorOpen] = useState(false);

  const chartOptions = [
    "Most Common CVE IDs",
    "Most Common Vulnerability Tags",
    "Most Common IP Addresses",
    "Most Common Ports",
    "Most Common Technologies",
  ];

  const chartData = [
    { value: 120000, date: "22/11" },
    { value: 4800000, date: "23/11" },
    { value: 350000, date: "24/11" },
    { value: 520000, date: "25/11" },
    { value: 680000, date: "26/11" },
    { value: 450000, date: "27/11" },
    { value: 990000, date: "28/11" },
  ];
  const maxValue = 5000000;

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
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold text-gray-800">KPI Summary</h3>
                <InfoTooltip content="Key performance indicators for the selected period" />
              </div>
              <PeriodDropdown
                isOpen={kpiOpen}
                selectedPeriod={kpiPeriod}
                onToggle={() => setKpiOpen((o) => !o)}
                onSelect={(label) => {
                  setKpiPeriod(label);
                  setKpiOpen(false);
                }}
                onClose={() => setKpiOpen(false)}
              />
            </div>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="text-sm font-medium text-gray-600 mb-3">Total Targets</div>
                <div className="flex items-end justify-between">
                  <div className="text-3xl font-bold text-gray-900">10910</div>
                  <MiniLineChart path="M0,25 Q20,15 40,30 T70,20 L90,23" />
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="text-sm font-medium text-gray-600 mb-3">Total Subdomains</div>
                <div className="flex items-end justify-between">
                  <div className="text-3xl font-bold text-gray-900">48.26 M</div>
                  <MiniLineChart path="M0,28 Q25,18 50,25 T80,22 L90,26" color="#10B981" />
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="text-sm font-medium text-gray-600 mb-3">Total Endpoints</div>
                <div className="flex items-end justify-between">
                  <div className="text-3xl font-bold text-gray-900">1,156 M</div>
                  <MiniLineChart path="M0,20 Q30,35 60,22 T85,28 L90,25" color="#F59E0B" />
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-6 hover:shadow-md transition-shadow">
                <div className="text-sm font-medium text-gray-600 mb-3">Total Vulnerabilities</div>
                <div className="flex items-end justify-between">
                  <div className="text-3xl font-bold text-gray-900">4.17%</div>
                  <MiniLineChart path="M0,28 Q20,35 45,18 T75,25 L90,22" color="#EF4444" />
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
              <PeriodDropdown
                isOpen={activityOpen}
                selectedPeriod={activityPeriod}
                onToggle={() => setActivityOpen((o) => !o)}
                onSelect={(label) => {
                  setActivityPeriod(label);
                  setActivityOpen(false);
                }}
                onClose={() => setActivityOpen(false)}
              />
            </div>
            <div className="space-y-4">
              {["Stark Enterprises Limited", "StarkSupport_Team", "StarkIndustries_Official", "@Stark_JobAlerts"].map((name, i) => (
                <div key={i} className="flex justify-between p-3 rounded-lg hover:bg-gray-50 transition">
                  <div>
                    <div className="font-medium text-gray-900">{name}</div>
                    <div className="text-sm text-blue-600">Malicious URL</div>
                  </div>
                  <div className="text-sm text-gray-500">17/08/2024</div>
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
              <PeriodDropdown
                isOpen={geoOpen}
                selectedPeriod={geoPeriod}
                onToggle={() => setGeoOpen((o) => !o)}
                onSelect={(label) => {
                  setGeoPeriod(label);
                  setGeoOpen(false);
                }}
                onClose={() => setGeoOpen(false)}
              />
            </div>
            <div className="relative h-96 bg-gray-100 rounded-lg overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-sm">
                [World Map — Major clusters in India (8957), USA, Europe]
              </div>
              <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg p-4 text-sm space-y-2">
                {["#1E40AF", "#3B82F6", "#60A5FA", "#93BBFC", "#BFDBFE"].map((c, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: c }}></div>
                    <span className="text-gray-700">India</span>
                    <strong className="ml-auto">8957</strong>
                  </div>
                ))}
              </div>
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
              <PeriodDropdown
                isOpen={vulnOpen}
                selectedPeriod={vulnPeriod}
                onToggle={() => setVulnOpen((o) => !o)}
                onSelect={(label) => {
                  setVulnPeriod(label);
                  setVulnOpen(false);
                }}
                onClose={() => setVulnOpen(false)}
              />
            </div>
            <div className="flex flex-col items-center mt-8">
              <div className="relative w-44 h-44 mb-8">
                <svg viewBox="0 0 36 36" className="-rotate-90">
                  <circle cx="18" cy="18" r="15.915" stroke="#f3f4f6" strokeWidth="4" fill="none" />
                  
                  {/* Low - Green (largest segment) */}
                  <circle 
                    cx="18" cy="18" r="15.915" 
                    stroke="#10b981" 
                    strokeWidth="4" 
                    strokeDasharray="50 100" 
                    fill="none"
                    className="hover:stroke-[5] transition-all cursor-pointer peer/low"
                  />
                  
                  {/* Critical - Pink */}
                  <circle 
                    cx="18" cy="18" r="15.915" 
                    stroke="#ec4899" 
                    strokeWidth="4" 
                    strokeDasharray="25 100" 
                    strokeDashoffset="-50" 
                    fill="none"
                    className="hover:stroke-[5] transition-all cursor-pointer peer/critical"
                  />
                  
                  {/* Medium - Yellow */}
                  <circle 
                    cx="18" cy="18" r="15.915" 
                    stroke="#eab308" 
                    strokeWidth="4" 
                    strokeDasharray="15 100" 
                    strokeDashoffset="-75" 
                    fill="none"
                    className="hover:stroke-[5] transition-all cursor-pointer peer/medium"
                  />
                  
                  {/* High - Red */}
                  <circle 
                    cx="18" cy="18" r="15.915" 
                    stroke="#ef4444" 
                    strokeWidth="4" 
                    strokeDasharray="10 100" 
                    strokeDashoffset="-90" 
                    fill="none"
                    className="hover:stroke-[5] transition-all cursor-pointer peer/high"
                  />
                </svg>
                
                {/* Low Hover Label */}
                <div className="absolute top-0 right-0 opacity-0 peer-hover/low:opacity-100 transition-opacity pointer-events-none bg-white px-2 py-1 rounded shadow-md text-xs font-semibold text-gray-700">
                  Low 200
                </div>
                
                {/* Critical Hover Label */}
                <div className="absolute bottom-0 right-0 opacity-0 peer-hover/critical:opacity-100 transition-opacity pointer-events-none bg-white px-2 py-1 rounded shadow-md text-xs font-semibold text-gray-700">
                  Critical 300
                </div>
                
                {/* Medium Hover Label */}
                <div className="absolute bottom-0 left-0 opacity-0 peer-hover/medium:opacity-100 transition-opacity pointer-events-none bg-white px-2 py-1 rounded shadow-md text-xs font-semibold text-gray-700">
                  Medium 150
                </div>
                
                {/* High Hover Label */}
                <div className="absolute top-0 left-0 opacity-0 peer-hover/high:opacity-100 transition-opacity pointer-events-none bg-white px-2 py-1 rounded shadow-md text-xs font-semibold text-gray-700">
                  High 100
                </div>
                
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-3xl font-bold text-gray-900">34,856</div>
                  <div className="text-sm text-gray-500">Total</div>
                </div>
              </div>
              
              {/* Legends at Bottom */}
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-pink-500"></div>
                  <span className="text-gray-700">Critical</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-red-500"></div>
                  <span className="text-gray-700">High</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-yellow-500"></div>
                  <span className="text-gray-700">Medium</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-green-500"></div>
                  <span className="text-gray-700">Low</span>
                </div>
              </div>
            </div>
          </div>

         {/* Most Vulnerable Target – EXACT MATCH TO YOUR FINAL SCREENSHOT */}
<div className="lg:col-span-2 bg-white rounded-xl border shadow-sm p-6">
  <div className="flex items-center justify-between mb-4">
    <div className="flex items-center gap-2">
      <h3 className="text-lg font-semibold text-gray-800">Most Vulnerable Target</h3>
      <InfoTooltip content="Target with highest vulnerability count over time" />
    </div>
    <PeriodDropdown
      isOpen={mostVulnOpen}
      selectedPeriod={mostVulnPeriod}
      onToggle={() => setMostVulnOpen((o) => !o)}
      onSelect={(label) => {
        setMostVulnPeriod(label);
        setMostVulnOpen(false);
      }}
      onClose={() => setMostVulnOpen(false)}
    />
  </div>

  <div className="relative h-80">
    {/* Y-Axis Labels */}
    <div className="absolute left-0 top-10 flex flex-col justify-between h-64 text-xs text-gray-500">
      {["5M", "1M", "500k", "100k", "50k", "0"].map((label) => (
        <span key={label} className="text-right pr-3 -ml-1">{label}</span>
      ))}
    </div>

    {/* Uniform Grid Lines */}
    <div className="absolute inset-x-0 top-10 h-90 pointer-events-none">
      {Array.from({ length: 11 }, (_, i) => (
        <div
          key={i}
          className="border-t border-gray-200/80 absolute w-full"
          style={{ top: `${i * 10}%` }}
        />
      ))}
    </div>

    {/* Main Chart */}
    <div className="ml-16 h-full">
      <svg viewBox="0 0 800 320" className="w-full h-full">
        <defs>
          <linearGradient id="pinkArea" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fce7f3" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#fce7f3" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Area Fill */}
        <path
          d="M40,280 Q140,60 260,90 Q380,160 500,130 Q620,70 740,200 L740,300 L40,300 Z"
          fill="url(#pinkArea)"
        />

        {/* Dotted Line */}
        <path
          d="M40,280 Q140,60 260,90 Q380,160 500,130 Q620,70 740,200"
          fill="none"
          stroke="#f472b6"
          strokeWidth="2.5"
          strokeDasharray="9,7"
          strokeLinecap="round"
        />

        {/* Data Points (White Circles with Pink Border) */}
        {[
          { x: 40, y: 280 },
          { x: 260, y: 90 },
          { x: 500, y: 130 },
          { x: 740, y: 200 },
        ].map((point, i) => (
          <circle
            key={i}
            cx={point.x}
            cy={point.y}
            r="5.5"
            fill="white"
            stroke="#f472b6"
            strokeWidth="3"
          />
        ))}

        {/* Tooltip Bubble - Count: 200 */}
        <g>
          <rect x="340" y="130" width="108" height="34" rx="8" fill="white" stroke="#e5e7eb" strokeWidth="1.5" />
          <text x="394" y="152" textAnchor="middle" fontSize="13" fill="#374151" fontWeight="600">
            Count: 500k
          </text>
        </g>

        {/* X-Axis Labels */}
        {["22/11", "23/11", "24/11", "25/11", "26/11", "27/11", "28/11"].map((date, i) => (
          <text
            key={date}
            x={40 + i * 116.7}
            y="310"
            textAnchor="middle"
            fontSize="11"
            fill="#9ca3af"
          >
            {date}
          </text>
        ))}
      </svg>
    </div>
  </div>
</div>
        </div>

        {/* Exposure Analytics */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-gray-900">Exposure Analytics</h2>
              <InfoTooltip content="Detailed exposure insights" />
            </div>
          </div>

          {/* Security Configuration */}
          <div className="bg-white rounded-xl border shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold text-gray-800">Security Configuration</h3>
                <InfoTooltip content="CSP and security header status" />
              </div>
              <PeriodDropdown
                isOpen={securityOpen}
                selectedPeriod={securityPeriod}
                onToggle={() => setSecurityOpen((o) => !o)}
                onSelect={(label) => {
                  setSecurityPeriod(label);
                  setSecurityOpen(false);
                }}
                onClose={() => setSecurityOpen(false)}
              />
            </div>
            <div className="grid grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-sm text-gray-600 mb-2">Status</div>
                <div className="text-xl font-bold text-red-600">CSP Not Enforced</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-2">Number of Assets</div>
                <div className="text-2xl font-bold">10910</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-2">CSP Missing</div>
                <div className="text-2xl font-bold text-orange-600">10910</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-2">Total Targets</div>
                <div className="text-2xl font-bold">10910</div>
              </div>
            </div>
          </div>

          {/* Most Common CVE IDs / Chart Selector */}
          <div className="bg-white rounded-xl border shadow-sm p-6">
            

            {/* Your existing chart selector dropdown */}
            <div className="mb-6">
              <div className="relative inline-block">
                <button
                  onClick={() => setChartSelectorOpen(!chartSelectorOpen)}
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  {selectedChart}
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {chartSelectorOpen && (
                  <div className="absolute mt-2 w-72 bg-white rounded-lg shadow-xl border z-50">
                    {chartOptions.map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setSelectedChart(option);
                          setChartSelectorOpen(false);
                        }}
                        className="w-full px-4 py-3 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center justify-between transition"
                      >
                        {option}
                        {option === selectedChart && (
                          <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Bar Chart */}
<div className="relative h-96 pt-4">

  {/* Y-axis labels with exact spacing */}
  <div
    className="absolute left-0 top-4 flex flex-col justify-between text-xs text-gray-500 w-12"
    style={{ height: "320px" }}
  >
    {["5M", "4M", "3M", "2M", "1M", "0"].map((label) => (
      <span key={label} className="text-right pr-2">
        {label}
      </span>
    ))}
  </div>

  {/* Chart area */}
  <div className="ml-14 relative">

    {/* Grid lines */}
    <div className="absolute inset-x-0 top-0" style={{ height: "320px" }}>
      {[0, 1, 2, 3, 4, 5].map((index) => (
        <div
          key={index}
          className="border-t border-gray-200 absolute w-full"
          style={{ top: `${(index * 100) / 5}%` }}
        />
      ))}
    </div>

    {/* Bars */}
    <div
      className="relative pt-4 flex items-end justify-between gap-8 px-8"
      style={{ height: "320px" }}
    >
      {chartData.map((item, i) => {
        const height = (item.value / 5000000) * 100;

        return (
          <div key={i} className="flex flex-col items-center group">
            {/* Tooltip */}
            <div className="mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs rounded px-2 py-1 whitespace-nowrap z-10">
              {item.value.toLocaleString()}
            </div>

            {/* Bar wrapper */}
            <div
              className="relative w-6 bg-gray-100 rounded-t-sm overflow-hidden"
              style={{ height: "320px" }}
            >
              <div
                className="absolute bottom-0 w-full bg-blue-600 hover:bg-blue-700 transition-all duration-300"
                style={{ height: `${height}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>

    {/* X-axis labels */}
    <div className="flex justify-between gap-8 px-8 mt-5 ml-5">
      {chartData.map((item, i) => (
        <div key={i} className="flex justify-center" style={{ width: "24px" }}>
          <span className="text-xs text-gray-600 font-medium whitespace-nowrap">
            {item.date}
          </span>
        </div>
      ))}
    </div>

  </div>
</div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;