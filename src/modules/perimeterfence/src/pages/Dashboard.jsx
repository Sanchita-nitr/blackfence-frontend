import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Info, ChevronDown, Search } from 'lucide-react';
import PeriodDropdown from "../../../../core/components/PeriodDropdown";

// Header Component
const Header = () => (
  <div className="flex items-center justify-between px-6 py-4 bg-white border-b">
    <h1 className="text-xl font-semibold text-gray-800">PerimeterFence Overview</h1>
    <div className="flex items-center gap-4">
      <div className="relative">
        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
        <input 
          type="text" 
          placeholder="Search by Keywords..." 
          className="pl-10 pr-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50 text-sm">
        <span>1 out of 1137</span>
        <ChevronDown className="w-4 h-4" />
      </button>
    </div>
  </div>
);

// KPI Summary Card Component
const KPISummaryCard = ({ title, value, chart, info }) => (
  <div className="flex-1 min-w-[200px]">
    <div className="flex items-center gap-2 mb-2">
      <span className="text-sm text-gray-600">{title}</span>
      {info && <Info className="w-4 h-4 text-gray-400" />}
    </div>
    <div className="flex items-center justify-between">
      <span className="text-2xl font-bold text-gray-900">{value}</span>
      {chart && <div className="w-20 h-10">{chart}</div>}
    </div>
  </div>
);

// Mini Line Chart Component
const MiniLineChart = ({ color = '#3B82F6' }) => (
  <svg viewBox="0 0 100 40" className="w-full h-full">
    <path
      d="M 0,20 L 20,15 L 40,25 L 60,10 L 80,20 L 100,15"
      fill="none"
      stroke={color}
      strokeWidth="2"
    />
  </svg>
);

// Activity Feed Item Component
const ActivityFeedItem = ({ company, url, date }) => (
  <div className="flex items-center justify-between py-2 hover:bg-gray-50 px-3 rounded">
    <div className="flex-1">
      <div className="font-medium text-sm text-gray-900">{company}</div>
      <div className="text-xs text-blue-600">{url}</div>
    </div>
    <div className="text-xs text-gray-500">{date}</div>
  </div>
);

// Activity Feed Component
const ActivityFeed = ({ dropdownOpen, setDropdownOpen, selectedLabel, setSelectedLabel }) => (
  <div className="bg-white rounded-lg border p-5">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <h3 className="text-sm font-semibold text-gray-800">Activity Feed</h3>
        <Info className="w-4 h-4 text-gray-400" />
      </div>
      <div className="relative">
        <PeriodDropdown
          isOpen={dropdownOpen}
          selectedPeriod={selectedLabel}
          onToggle={() => setDropdownOpen((o) => !o)}
          onSelect={(label) => {
            setSelectedLabel(label);
            setDropdownOpen(false);
          }}
          onClose={() => setDropdownOpen(false)}
        />
      </div>
    </div>
    <div className="text-xs text-gray-500 mb-3">October 8-10</div>
    <div className="space-y-1">
      <ActivityFeedItem 
        company="Stark Enterprises Limited" 
        url="Malicious URL" 
        date="17/08/2024" 
      />
      <ActivityFeedItem 
        company="StarkSupport-Team" 
        url="Malicious URL" 
        date="17/08/2024" 
      />
      <ActivityFeedItem 
        company="Starkinfratech Official" 
        url="Malicious URL" 
        date="17/08/2024" 
      />
      <ActivityFeedItem 
        company="@Stark_JonMartin" 
        url="Malicious URL" 
        date="17/08/2024" 
      />
    </div>
  </div>
);

// Geographical Map Component
const GeographicalMap = ({ dropdownOpen, setDropdownOpen, selectedLabel, setSelectedLabel }) => (
  <div className="bg-white rounded-lg border p-5">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <h3 className="text-sm font-semibold text-gray-800">Geographical Distribution of Assets</h3>
        <Info className="w-4 h-4 text-gray-400" />
      </div>
      <div className="relative">
        <PeriodDropdown
          isOpen={dropdownOpen}
          selectedPeriod={selectedLabel}
          onToggle={() => setDropdownOpen((o) => !o)}
          onSelect={(label) => {
            setSelectedLabel(label);
            setDropdownOpen(false);
          }}
          onClose={() => setDropdownOpen(false)}
        />
      </div>
    </div>
    <div className="text-xs text-gray-500 mb-3">October 8-10</div>
    <div className="relative h-64 bg-gray-50 rounded-lg overflow-hidden">
      <svg viewBox="0 0 800 300" className="w-full h-full">
        {/* World map simplified paths */}
        <path d="M100,150 Q150,120 200,150 T300,140" fill="#E5E7EB" opacity="0.3" />
        <path d="M350,100 L400,120 L450,100 L500,130" fill="#E5E7EB" opacity="0.3" />
        
        {/* Location markers */}
        <circle cx="230" cy="120" r="6" fill="#3B82F6" />
        <circle cx="390" cy="150" r="8" fill="#3B82F6" />
        <circle cx="420" cy="160" r="6" fill="#3B82F6" />
      </svg>
      
      {/* Legend */}
      <div className="absolute top-4 right-4 bg-white rounded-lg shadow-md p-3 space-y-2 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded-sm"></div>
          <span className="text-gray-700">India</span>
          <span className="font-semibold ml-2">8957</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-sm"></div>
          <span className="text-gray-700">India</span>
          <span className="font-semibold ml-2">8957</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-purple-500 rounded-sm"></div>
          <span className="text-gray-700">India</span>
          <span className="font-semibold ml-2">8957</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-yellow-500 rounded-sm"></div>
          <span className="text-gray-700">India</span>
          <span className="font-semibold ml-2">8957</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-orange-500 rounded-sm"></div>
          <span className="text-gray-700">India</span>
          <span className="font-semibold ml-2">8957</span>
        </div>
      </div>
    </div>
  </div>
);

// Vulnerability Breakdown Donut Chart
const VulnerabilityBreakdown = ({ dropdownOpen, setDropdownOpen, selectedLabel, setSelectedLabel }) => {
  const data = [
    { label: 'Critical', value: 34856, color: '#EF4444' },
    { label: 'High', value: 200, color: '#10B981' },
    { label: 'Medium', value: 200, color: '#F59E0B' },
    { label: 'Low', value: 200, color: '#8B5CF6' }
  ];

  return (
    <div className="bg-white rounded-lg border p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-gray-800">Vulnerability Breakdown</h3>
          <Info className="w-4 h-4 text-gray-400" />
        </div>
        <div className="relative">
          <PeriodDropdown
            isOpen={dropdownOpen}
            selectedPeriod={selectedLabel}
            onToggle={() => setDropdownOpen((o) => !o)}
            onSelect={(label) => {
              setSelectedLabel(label);
              setDropdownOpen(false);
            }}
            onClose={() => setDropdownOpen(false)}
          />
        </div>
      </div>
      <div className="text-xs text-gray-500 mb-3">October 8-10</div>
      <div className="flex items-center gap-6">
        <div className="relative w-36 h-36">
          <svg viewBox="0 0 100 100" className="transform -rotate-90">
            <circle cx="50" cy="50" r="35" fill="none" stroke="#FEE2E2" strokeWidth="15" />
            <circle cx="50" cy="50" r="35" fill="none" stroke="#EF4444" strokeWidth="15" strokeDasharray="55 220" />
            <circle cx="50" cy="50" r="35" fill="none" stroke="#10B981" strokeWidth="15" strokeDasharray="55 220" strokeDashoffset="-55" />
            <circle cx="50" cy="50" r="35" fill="none" stroke="#F59E0B" strokeWidth="15" strokeDasharray="55 220" strokeDashoffset="-110" />
            <circle cx="50" cy="50" r="35" fill="none" stroke="#8B5CF6" strokeWidth="15" strokeDasharray="55 220" strokeDashoffset="-165" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-xl font-bold">34,856</div>
            <div className="text-xs text-gray-500">Low: 200</div>
          </div>
        </div>
        <div className="space-y-2 text-xs">
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: item.color }}></div>
              <span className="text-gray-600 w-16">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Most Vulnerable Target Line Chart
const MostVulnerableTarget = ({ dropdownOpen, setDropdownOpen, selectedLabel, setSelectedLabel }) => (
  <div className="bg-white rounded-lg border p-5">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <h3 className="text-sm font-semibold text-gray-800">Most Vulnerable Target</h3>
        <Info className="w-4 h-4 text-gray-400" />
      </div>
      <div className="relative">
        <PeriodDropdown
          isOpen={dropdownOpen}
          selectedPeriod={selectedLabel}
          onToggle={() => setDropdownOpen((o) => !o)}
          onSelect={(label) => {
            setSelectedLabel(label);
            setDropdownOpen(false);
          }}
          onClose={() => setDropdownOpen(false)}
        />
      </div>
    </div>
    <div className="text-xs text-gray-500 mb-3">October 8-10</div>
    <div className="h-48 relative">
      <svg viewBox="0 0 800 200" className="w-full h-full">
        {/* Grid lines */}
        <line x1="0" y1="40" x2="800" y2="40" stroke="#F3F4F6" strokeWidth="1" />
        <line x1="0" y1="80" x2="800" y2="80" stroke="#F3F4F6" strokeWidth="1" />
        <line x1="0" y1="120" x2="800" y2="120" stroke="#F3F4F6" strokeWidth="1" />
        <line x1="0" y1="160" x2="800" y2="160" stroke="#F3F4F6" strokeWidth="1" />
        
        {/* Y-axis labels */}
        <text x="10" y="35" fontSize="10" fill="#9CA3AF">1M</text>
        <text x="10" y="75" fontSize="10" fill="#9CA3AF">750k</text>
        <text x="10" y="115" fontSize="10" fill="#9CA3AF">500k</text>
        <text x="10" y="155" fontSize="10" fill="#9CA3AF">250k</text>
        
        {/* Line chart */}
        <path
          d="M100,100 Q200,60 300,80 T500,50 Q600,70 700,90 T750,100"
          fill="none"
          stroke="#F472B6"
          strokeWidth="2"
        />
        
        {/* Area fill */}
        <path
          d="M100,100 Q200,60 300,80 T500,50 Q600,70 700,90 T750,100 L750,180 L100,180 Z"
          fill="url(#gradient)"
          opacity="0.2"
        />
        
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F472B6" />
            <stop offset="100%" stopColor="#F472B6" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        {/* Data point */}
        <circle cx="500" cy="50" r="4" fill="#F472B6" />
        <text x="500" y="40" textAnchor="middle" fontSize="11" fill="#6B7280" fontWeight="500">Count: 200</text>
      </svg>
      
      {/* X-axis labels */}
      <div className="flex justify-between mt-2 px-12 text-xs text-gray-500">
        <span>12/23</span>
        <span>01/23</span>
        <span>03/24</span>
        <span>04/24</span>
        <span>09/25</span>
        <span>06/26</span>
        <span>07/24</span>
      </div>
    </div>
  </div>
);

// Security Configuration Component
const SecurityConfiguration = ({ dropdownOpen, setDropdownOpen, selectedLabel, setSelectedLabel }) => (
  <div className="bg-white rounded-lg border p-5">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <h3 className="text-sm font-semibold text-gray-800">Security Configuration</h3>
        <Info className="w-4 h-4 text-gray-400" />
      </div>
      <div className="text-xs text-gray-500">October 8-10</div>
    </div>
    <div className="grid grid-cols-5 gap-4">
      <div className="text-center">
        <div className="text-xs text-gray-600 mb-2">Status</div>
        <div className="text-sm font-semibold">CSP Not Enforced</div>
      </div>
      <div className="text-center">
        <div className="text-xs text-gray-600 mb-2">Number of Assets</div>
        <div className="text-lg font-bold">10910</div>
      </div>
      <div className="text-center">
        <div className="text-xs text-gray-600 mb-2">CSP Missing</div>
        <div className="text-lg font-bold">10910</div>
      </div>
      <div className="text-center">
        <div className="text-xs text-gray-600 mb-2">Total Targets</div>
        <div className="text-lg font-bold">10910</div>
      </div>
      <div className="text-center">
        <div className="text-xs text-gray-600 mb-2"></div>
        <div className="text-lg font-bold"></div>
      </div>
    </div>
  </div>
);

// Bar Chart Component
const BarChart = ({ dropdownOpen, setDropdownOpen, selectedLabel, setSelectedLabel }) => (
  <div className="bg-white rounded-lg border p-5">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <h3 className="text-sm font-semibold text-gray-800">Most Common CVE Era</h3>
        <Info className="w-4 h-4 text-gray-400" />
      </div>
      <div className="relative">
        <PeriodDropdown
          isOpen={dropdownOpen}
          selectedPeriod={selectedLabel}
          onToggle={() => setDropdownOpen((o) => !o)}
          onSelect={(label) => {
            setSelectedLabel(label);
            setDropdownOpen(false);
          }}
          onClose={() => setDropdownOpen(false)}
        />
      </div>
    </div>
    <div className="h-56 flex items-end justify-around gap-3 px-6">
      {[
        { height: 30, date: '01/01/2025' },
        { height: 60, date: '02/01/2025' },
        { height: 45, date: '03/01/2025' },
        { height: 85, date: '04/01/2025' },
        { height: 55, date: '05/01/2025' },
        { height: 70, date: '06/01/2025' },
        { height: 95, date: '07/01/2025' }
      ].map((bar, index) => (
        <div key={index} className="flex flex-col items-center flex-1">
          <div 
            className="w-full bg-blue-500 rounded-t transition-all hover:bg-blue-600" 
            style={{ height: `${bar.height}%` }}
          ></div>
          <span className="text-xs text-gray-500 mt-2 whitespace-nowrap">{bar.date}</span>
        </div>
      ))}
    </div>
  </div>
);

// Main Dashboard Component
const Dashboard = () => {
  const [activityDropdown, setActivityDropdown] = useState(false);
  const [geoDropdown, setGeoDropdown] = useState(false);
  const [vulnDropdown, setVulnDropdown] = useState(false);
  const [targetDropdown, setTargetDropdown] = useState(false);
  const [cveDropdown, setCveDropdown] = useState(false);
  
  const [activityPeriod, setActivityPeriod] = useState('Last Week');
  const [geoPeriod, setGeoPeriod] = useState('Last Week');
  const [vulnPeriod, setVulnPeriod] = useState('Last Week');
  const [targetPeriod, setTargetPeriod] = useState('Last Week');
  const [cvePeriod, setCvePeriod] = useState('Last Week');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="p-6 space-y-6">
        {/* KPI Summary Section */}
        <div className="bg-white rounded-lg border p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-gray-800">KPI Summary</h3>
              <Info className="w-4 h-4 text-gray-400" />
            </div>
            <button className="text-xs text-blue-600 hover:underline">Last Week</button>
          </div>
          <div className="text-xs text-gray-500 mb-4">October 8-10</div>
          <div className="flex gap-8">
            <KPISummaryCard
              title="Total Targets"
              value="10910"
              chart={<MiniLineChart color="#3B82F6" />}
            />
            <KPISummaryCard
              title="Total Subdomains"
              value="48.26 M"
              chart={<MiniLineChart color="#3B82F6" />}
            />
            <KPISummaryCard
              title="Total Endpoints"
              value="1,156 M"
              chart={<MiniLineChart color="#3B82F6" />}
            />
            <KPISummaryCard
              title="Total Vulnerabilities"
              value="4.17%"
              chart={<MiniLineChart color="#3B82F6" />}
            />
          </div>
        </div>

        {/* Activity Feed and Geographical Map Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <ActivityFeed 
            dropdownOpen={activityDropdown}
            setDropdownOpen={setActivityDropdown}
            selectedLabel={activityPeriod}
            setSelectedLabel={setActivityPeriod}
          />
          <div className="lg:col-span-2">
            <GeographicalMap 
              dropdownOpen={geoDropdown}
              setDropdownOpen={setGeoDropdown}
              selectedLabel={geoPeriod}
              setSelectedLabel={setGeoPeriod}
            />
          </div>
        </div>

        {/* Vulnerability Breakdown and Most Vulnerable Target Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <VulnerabilityBreakdown 
            dropdownOpen={vulnDropdown}
            setDropdownOpen={setVulnDropdown}
            selectedLabel={vulnPeriod}
            setSelectedLabel={setVulnPeriod}
          />
          <div className="lg:col-span-2">
            <MostVulnerableTarget 
              dropdownOpen={targetDropdown}
              setDropdownOpen={setTargetDropdown}
              selectedLabel={targetPeriod}
              setSelectedLabel={setTargetPeriod}
            />
          </div>
        </div>

        {/* Exposure Analytics Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-gray-800">Exposure Analytics</h3>
            <Info className="w-4 h-4 text-gray-400" />
          </div>
          <div className="text-xs text-gray-500">October 8-10</div>
          
          <SecurityConfiguration />
          
          <BarChart 
            dropdownOpen={cveDropdown}
            setDropdownOpen={setCveDropdown}
            selectedLabel={cvePeriod}
            setSelectedLabel={setCvePeriod}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;