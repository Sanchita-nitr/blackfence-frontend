import { useState, useEffect } from 'react';
import { getTopCountriesBotTraffic } from '../../api/api';
import DataGridTable from '../../../../../core/components/dataGridTable';
import { TopCountriesByBotTrafficColumns } from '../../utils/TableColumnDef';

function TopCountriesByBotTraffic() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getTopCountriesBotTraffic();
      
      if (response.success && response.data) {
        setData(response.data);
      }
        console.log(response);

    } catch (err) {
      console.error('Error fetching top blocked IPs:', err);
      setError('Failed to load data. Please try again.');
    } finally {
      setLoading(false);
    }
  };


  if (loading) {
    return (
      <div className="flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading Most Affected Routes.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 px-10 py-4">
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <DataGridTable
            data={data}
            columns={TopCountriesByBotTrafficColumns}
            enableSorting
            enableRowSelection
          />
        </div>
      </div>
    </div>
  );
}

export default TopCountriesByBotTraffic;