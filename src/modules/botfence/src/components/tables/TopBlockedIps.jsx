import { useState, useEffect } from 'react';
import { getTopBlockedIps, searchBlockedIps } from '../../api/api';
import DataGridTable from '../../../../../core/components/dataGridTable';
import { topBlockedIPsColumns } from '../../utils/TableColumnDef';

function TopBlockedIps({ searchTerm = '' }) {
  const [data, setData] = useState([]);
  const [initialData, setInitialData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const transformData = (items) =>
    items.map((item) => ({
      clientIP: item.ipAddress,
      blockingType: item.duration,
      blockingTime: item.datetime,
      rulesTriggered: Array.isArray(item.eventDescription) ? item.eventDescription.join(', ') : item.eventDescription,
      country: item.country,
      asn: item.asn,
      totalRequests: item.totalRequests,
      asnOrganization: item.organization,
      infratype: item.category,
    }));

  // Fetch top blocked IPs on mount
  useEffect(() => {
    const fetchTopIPs = async () => {
      setLoading(true);
      try {
        const response = await getTopBlockedIps();
        if (response.success && response.data) {
          const transformed = transformData(response.data);
          setData(transformed);
          setInitialData(transformed);
        }
      } catch (err) {
        console.error(err);
        setError('Failed to load top blocked IPs');
      } finally {
        setLoading(false);
      }
    };
    fetchTopIPs();
  }, []);

  // Search functionality
  useEffect(() => {
    if (searchTerm.trim().length < 2) {
      setData(initialData);
      return;
    }

    const timeout = setTimeout(async () => {
      setLoading(true);
      try {
        const response = await searchBlockedIps({ query: searchTerm, page: 1, limit: 20 });
        if (response?.data) setData(transformData(response.data));
        else setData([]);
      } catch (err) {
        console.error(err);
        setError('Error searching blocked IPs');
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timeout);
  }, [searchTerm, initialData]);

  if (loading) return <div className="text-center p-8">Loading blocked IPs...</div>;
  if (error) return <div className="text-center text-red-500 p-8">{error}</div>;

  return (
    <div className="p-4">
      <DataGridTable data={data} columns={topBlockedIPsColumns} enableSorting enableRowSelection />
    </div>
  );
}

export default TopBlockedIps;
