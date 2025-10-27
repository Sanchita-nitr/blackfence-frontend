import { distributionData } from '../data/dashboardData';

function LeakSourceDistribution() {
  // Sample data structure - adjust based on your actual data
  const data = [
    { name: 'Malware logs', high: 60, medium: 30, low: 90, total: 180 },
    { name: 'Dark web', high: 50, medium: 25, low: 45, total: 120 },
    { name: 'Telegram', high: 40, medium: 20, low: 30, total: 90 },
    { name: 'Pastebin', high: 35, medium: 18, low: 27, total: 80 },
    { name: 'Facebook', high: 20, medium: 10, low: 20, total: 50 },
    { name: 'Instagram', high: 10, medium: 5, low: 10, total: 25 },
  ];

  const maxTotal = Math.max(...data.map(item => item.total));

  return (
    <div className="bg-white rounded-lg shadow p-6 h-[360px]">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold">Leak Source Distribution</h2>
          <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">i</span>
          </div>
        </div>
        <button className="px-3 py-1 border border-blue-500 text-blue-600 text-sm rounded">
          This week ▼
        </button>
      </div>

      <div className="space-y-4">
        {data.map((item, index) => {
          const highPercent = (item.high / maxTotal) * 100;
          const mediumPercent = (item.medium / maxTotal) * 100;
          const lowPercent = (item.low / maxTotal) * 100;

          return (
            <div key={index} className="flex items-center gap-3">
              <span className="text-sm text-gray-700 w-24 flex-shrink-0">{item.name}</span>
              
              <div className="flex-1 flex items-center">
                {/* High */}
                <div
                  className="h-6 bg-blue-900 rounded-l"
                  style={{ width: `${highPercent}%` }}
                ></div>
                {/* Medium */}
                <div
                  className="h-6 bg-blue-500"
                  style={{ width: `${mediumPercent}%` }}
                ></div>
                {/* Low */}
                <div
                  className="h-6 bg-blue-200 rounded-r"
                  style={{ width: `${lowPercent}%` }}
                ></div>
                {/* Total value right after the graph */}
                <span className="text-sm text-gray-600 ml-2 flex-shrink-0">
                  {item.total}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-900 rounded-sm"></div>
          <span className="text-gray-700">High</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-500 rounded-sm"></div>
          <span className="text-gray-700">Medium</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blue-200 rounded-sm"></div>
          <span className="text-gray-700">Low</span>
        </div>
      </div>
    </div>
  );
}

export default LeakSourceDistribution;