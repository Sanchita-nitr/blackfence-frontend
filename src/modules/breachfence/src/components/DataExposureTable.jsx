import { useState, useEffect } from "react";
import { AlertCircle, Info } from "lucide-react";
import axios from "axios";
import { VITE_REACT_URL } from "../../../../../config";
import InfoTooltip from "../../../../core/components/InfoTip";

function DataExposureTable({ onError }) {
  const [dataExposure, setDataExposure] = useState([]);
  const [loading, setLoading] = useState(true);
  const BASE_URL = VITE_REACT_URL;

  useEffect(() => {
    fetchDataExposure();
  }, []);

  const fetchDataExposure = async () => {
    try {
      setLoading(true);
      if (onError) onError(null);

      const response = await axios.get(
        `${BASE_URL}breachfence/api/v1/dashboard/get-data-exposure`,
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
      <div className="flex items-center gap-1 mb-4">
        <h2 className="text-lg font-semibold">Data Exposure</h2>
        <InfoTooltip text="Identifies your top exposed data points to guide policy and enforcement priorities." />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left rtl:text-right">
          <thead>
            <tr className="border-b border-2 bg-[#E5E7EB] p-2">
              <th scope="col" className="text-left px-6 py-3 text-[#6B6B6B]">Type</th>
              <th scope="col" className="text-left px-6 py-3 text-[#6B6B6B]">Volume</th>
              <th scope="col" className="text-left px-6 py-3 text-[#6B6B6B]">Impact/Action</th>
            </tr>
          </thead>
          <tbody>
            {dataExposure.map((item, index) => (
              <tr key={index} className="border-b">
                <td scope="row" className="px-8 py-4">{item.label}</td>
                <td scope="row" className="px-8 py-4 font-semibold">{item.value}</td>
                <td scope="row" className="px-8 py-4">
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
