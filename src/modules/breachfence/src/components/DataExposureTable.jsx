import { useState, useEffect } from "react";
import { AlertCircle, Info } from "lucide-react";
import axios from "axios";

function DataExposureTable({ onError }) { 
  const [dataExposure, setDataExposure] = useState([]);
  const [loading, setLoading] = useState(true);
  // const BASE_URL = import.meta.env.VITE_REACT_URL;
  const BASE_URL = "https://blackfence.test.saptanglabs.com/api/";

  useEffect(() => {
    fetchDataExposure();
  }, []);

  const fetchDataExposure = async () => {
    try {
      setLoading(true);
      if (onError) onError(null);

      const response = await axios.get(
        `${BASE_URL}v1/dashboard/get-data-exposure`,
        {}
      );

      if (!response.data?.success) {
        throw new Error(
          response.data?.message || "Failed to fetch data exposure"
        );
      }

      const apiData = response.data?.data?.top_fields || [];

      // Convert snake_case / lowercase fields to human-readable
      const formatFieldName = (str) => {
        if (!str) return "Unknown";
        return str
          .replace(/_/g, " ")
          .replace(/\b\w/g, (char) => char.toUpperCase());
      };

      const formattedData = apiData.map((item) => ({
        label: formatFieldName(item.field),
        value: item.count?.toLocaleString() || 0,
        status: item.action || "No impact data",
      }));

      setDataExposure(formattedData);
    } catch (err) {
      console.error("Error fetching data exposure:", err);
      if (onError) {
        onError({
          component: "DataExposureTable",
          message: err.message,
          timestamp: new Date().toISOString(),
        });
      }

      // Fallback data
      setDataExposure([
        {
          label: "Passwords",
          value: "44,337",
          status: "High exposure risk",
        },
        {
          label: "Email Addresses",
          value: "12,784",
          status: "Medium exposure risk",
        },
        {
          label: "Usernames",
          value: "8,456",
          status: "Low exposure risk",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6 flex items-center justify-center h-[360px]">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 font-inter">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Data Exposure</h2>
        <Info className="w-4 h-4 text-gray-400" />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-2 bg-[#E5E7EB] p-2">
              <th className="text-left py-2 text-[#6B6B6B] p-2">Type</th>
              <th className="text-left py-2 text-[#6B6B6B]">Volume</th>
              <th className="text-left py-2 text-[#6B6B6B]">Impact/Action</th>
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

            {dataExposure.length === 0 && (
              <tr>
                <td colSpan="3" className="text-center py-4 text-gray-500">
                  No exposure data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default DataExposureTable;
