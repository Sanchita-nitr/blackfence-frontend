import  { useEffect, useState } from 'react';
import { getTopAffectedUrls } from '../api/api';

const CriticalApplicationPaths = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getTopAffectedUrls('this_year');
        if (res.success && res.results) {
          // Calculate relative percentage for each path
          const maxRequests = Math.max(...res.results.map(r => r.totalBlockedRequests));
          const formattedData = res.results.map(item => ({
            url: item.applicationPath,
            pct: maxRequests > 0 ? ((item.totalBlockedRequests / maxRequests) * 100).toFixed(1) : 0,
            count: item.totalBlockedRequests,
          }));
          setData(formattedData);
        } else {
          setData([]);
        }
      } catch (err) {
        console.error('Error fetching data:', err);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;

  if (!data.length) return <div>No data available.</div>;

  return (
    <div className="flex-1 overflow-y-auto">
      {data.map((u, i) => (
        <div key={i} className="flex items-center justify-between mb-2">
          <div className="w-3/4">
            <div className="text-xs text-gray-700 truncate">{u.url}</div>
            <div className="w-full h-3 mt-1 overflow-hidden bg-gray-100 rounded">
              <div className="h-3 bg-slate-600" style={{ width: `${u.pct}%` }} />
            </div>
          </div>
          <div className="w-1/4 text-sm font-medium text-right text-gray-700">
            {u.count.toLocaleString()}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CriticalApplicationPaths;
