import { AlertCircle } from 'lucide-react';
import { dataExposure } from "../data/dashboardData";
import { Info } from 'lucide-react';

function DataExposureTable() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Data Exposure</h2>
        <Info className="w-4 h-4 text-gray-400" />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b">
              <th className="text-left py-2 font-semibold">Total</th>
              <th className="text-left py-2 font-semibold">Volume</th>
              <th className="text-left py-2 font-semibold">Impact/Action</th>
            </tr>
          </thead>
          <tbody>
            {dataExposure.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="py-2">{item.label}</td>
                <td className="py-2 font-semibold">{item.value}</td>
                <td className="py-2">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-500" />
                    <span className="text-xs">{item.status}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DataExposureTable;