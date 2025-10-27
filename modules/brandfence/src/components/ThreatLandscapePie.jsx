import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from 'recharts';

// Pie Chart Component
const pieData = [
  { name: 'Fake Profiles', value: 120 },
  { name: 'Fake Apps', value: 90 },
  { name: 'Phishing Domains', value: 70 },
  { name: 'Malicious Ads', value: 60 },
  { name: 'Leaks', value: 50 },
  { name: 'Fake Reviews', value: 40 },
  { name: 'Scam Customer Care', value: 20 },
];

const PIE_COLORS = ['#3B82F6', '#93C5FD', '#FDE68A', '#86EFAC', '#34D399', '#FCA5A5', '#F97316'];

const ThreatLandscapePie = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">Threats by Category</h3>
      <div className="flex items-center justify-center gap-8">
        <ResponsiveContainer width={240} height={300}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="value"
              strokeWidth={0}
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={PIE_COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
        
        <div className="flex flex-col gap-3">
          {pieData.map((entry, index) => (
            <div key={entry.name} className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: PIE_COLORS[index] }}></div>
              <span className="text-sm text-gray-700 flex-1">{entry.name}</span>
              <span className="text-sm font-semibold text-gray-900">{entry.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Bar Chart Component
const barData = [
  { platform: 'Facebook', critical: 15, high: 10, medium: 20, low: 65 },
  { platform: 'Instagram', critical: 10, high: 5, medium: 15, low: 50 },
  { platform: 'Twitter/X', critical: 12, high: 8, medium: 18, low: 25 },
  { platform: 'YouTube', critical: 8, high: 12, medium: 15, low: 35 },
  { platform: 'Google Ads', critical: 15, high: 10, medium: 15, low: 15 },
  { platform: 'Telegram', critical: 8, high: 5, medium: 12, low: 15 },
  { platform: 'Dark Web', critical: 40, high: 15, medium: 15, low: 10 },
  { platform: 'Pastebin', critical: 8, high: 15, medium: 20, low: 20 },
  { platform: 'GitHub', critical: 10, high: 8, medium: 15, low: 12 },
  { platform: 'File Shares', critical: 15, high: 8, medium: 12, low: 25 },
];

const ThreatSourceBar = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-700">Threats by Source Platform</h3>
        <div className="flex items-center gap-4 text-xs text-gray-600">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 bg-red-400 rounded-sm"></div>
            <span>Critical</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 bg-yellow-300 rounded-sm"></div>
            <span>High</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 bg-blue-300 rounded-sm"></div>
            <span>Medium</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 bg-green-300 rounded-sm"></div>
            <span>Low</span>
          </div>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={barData} layout="vertical" margin={{ left: 10, right: 20, top: 5, bottom: 5 }}>
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="platform" width={90} tick={{ fontSize: 13 }} axisLine={false} tickLine={false} />
          <Tooltip />
          <Bar dataKey="critical" stackId="a" fill="#F87171" radius={[0, 0, 0, 0]} />
          <Bar dataKey="high" stackId="a" fill="#FDE047" radius={[0, 0, 0, 0]} />
          <Bar dataKey="medium" stackId="a" fill="#93C5FD" radius={[0, 0, 0, 0]} />
          <Bar dataKey="low" stackId="a" fill="#86EFAC" radius={[0, 3, 3, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// Main Dashboard
const ThreatLandscape = () => {
  return (
    <div className="p-6 bg-gray-50 h-[580px]">
      <div className="bg-white rounded-lg shadow-sm border-2 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-gray-900">Threat Landscape</h2>
              <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">i</div>
            </div>
            <p className="text-sm text-gray-500 mt-1">October 6-10</p>
          </div>
          <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-blue-600 bg-white hover:bg-gray-50">
            Last Week ▼
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <ThreatLandscapePie />
          <ThreatSourceBar />
        </div>
      </div>
    </div>
  );
};

export default ThreatLandscape;