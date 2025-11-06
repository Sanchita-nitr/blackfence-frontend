import { useState, useEffect } from 'react';
import { getTopBlockedIps } from '../../api/api';
import DataGridTable from '../../../../../core/components/dataGridTable';
import { topBlockedIPsColumns } from '../../utils/TableColumnDef';

function TopBlockedIps() {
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
      const response = await getTopBlockedIps();
      
      if (response.success && response.data) {
        const transformedData = response.data.map(item => ({
          clientIP: item.ipAddress,
          blockingType: item.duration,
          blockingTime: item.datetime,
          rulesTriggered: parseEventDescription(item.eventDescription),
          country: item.country,
          asn: item.asn,
          totalRequests: item.totalRequests,
          asnOrganization: item.organization,
          infratype: item.category,
        }));
        
        setData(transformedData);
      }
        console.log(response);

    } catch (err) {
      console.error('Error fetching top blocked IPs:', err);
      setError('Failed to load data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const parseEventDescription = (eventDesc) => {
    if (!eventDesc) return 'N/A';
    
    try {
      const cleaned = eventDesc
        .replace(/[\[\]']/g, '')
        .split(',')
        .map(item => item.trim())
        .join(', ');
      return cleaned;
    } catch (e) {
      return eventDesc;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading blocked IPs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 px-10">
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <DataGridTable
            data={data}
            columns={topBlockedIPsColumns}
            enableSorting
            enableRowSelection
          />
        </div>
      </div>
    </div>
  );
}

export default TopBlockedIps;