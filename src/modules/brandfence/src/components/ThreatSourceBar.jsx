import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { platform: 'Instagram', threats: 100 },
  { platform: 'Telegram', threats: 90 },
  { platform: 'YouTube', threats: 80 },
  { platform: 'TikTok', threats: 70 },
  { platform: 'Facebook', threats: 60 },
  { platform: 'Google Ads', threats: 50 },
];

const ThreatSourceBar = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">Threats by Source Platform</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} layout="horizontal">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="category" dataKey="platform" />
          <YAxis type="number" />
          <Tooltip />
          <Legend />
          <Bar dataKey="threats" fill="#10b981" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ThreatSourceBar;