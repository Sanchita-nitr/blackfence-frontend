import DataGridTable from '../../../../../core/components/dataGridTable';
import { topBlockedIPsColumns } from '../../utils/TableColumnDef';

function TopBlockedIps({ data = [], loading = false }) {
  if (loading) {
    return (
      <div className="text-center p-8">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <p className="mt-2 text-gray-600">Loading blocked IPs...</p>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="text-center p-8 text-gray-500">
        No blocked IPs found
      </div>
    );
  }

  return (
    <div className="p-4">
      <DataGridTable 
        data={data} 
        columns={topBlockedIPsColumns} 
        enableSorting 
        enableRowSelection 
      />
    </div>
  );
}

export default TopBlockedIps;