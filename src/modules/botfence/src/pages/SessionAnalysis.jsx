import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import Pagination from '../../../../core/components/pagination';
import TopBlockedIps from '../components/tables/TopBlockedIps';
import CriticalApplicationPaths from '../components/tables/CriticalApplicationPaths';
import TopCountriesByBotTraffic from '../components/tables/TopCountriesBotTraffic';
import Filter from '../components/filter/filter';
import { Export } from '../components/export/export';
import { exportTopBlockedIps, searchBlockedIps, getTopBlockedIps } from '../api/api';

export default function SessionAnalysis() {
  const [activeTab, setActiveTab] = useState('Top Blocked IPs');
  const [showFilter, setShowFilter] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [blockedIps, setBlockedIps] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch default Top Blocked IPs when component mounts
  useEffect(() => {
    fetchDefaultData();
  }, []);

  const fetchDefaultData = async () => {
    try {
      setLoading(true);
      const response = await getTopBlockedIps();
      if (response.success && response.data) {
        setBlockedIps(transformData(response.data));
      }
    } catch (error) {
      console.error('Error fetching default Top Blocked IPs:', error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Debounce search logic
  useEffect(() => {
    if (searchTerm.length < 2) {
      // Less than 2 characters: show default data again
      fetchDefaultData();
      return;
    }

    const delayDebounce = setTimeout(() => {
      fetchSearchResults(searchTerm);
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchTerm]);

  const fetchSearchResults = async (query) => {
    try {
      setLoading(true);
      const response = await searchBlockedIps({ query, page: 1, limit: 10 });

      if (response?.data) {
        setBlockedIps(transformData(response.data));
      } else {
        setBlockedIps([]);
      }
    } catch (error) {
      console.error('Error searching blocked IPs:', error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Transform API structure to your table’s expected shape
  const transformData = (dataArray) => {
    return dataArray.map((item) => ({
      clientIP: item.ipAddress,
      blockingType: item.duration,
      blockingTime: item.datetime,
      rulesTriggered: Array.isArray(item.eventDescription)
        ? item.eventDescription.join(', ')
        : 'N/A',
      country: item.country,
      asn: item.asn,
      totalRequests: item.totalRequests,
      asnOrganization: item.organization,
      infratype: item.category,
    }));
  };

  const handleApply = (filters) => {
    console.log('Applied filters:', filters);
    setShowFilter(false);
  };

  const handleExport = async () => {
    try {
      await exportTopBlockedIps();
    } catch (error) {
      alert('Failed to export CSV. Please try again.');
    }
  };

  return (
    <div className="relative w-full h-full p-4 text-black bg-white rounded-lg shadow-md">
      <div className="flex items-center justify-between">
        <div className="flex gap-8">
          {['Top Blocked IPs', 'Critical Application Paths', 'Top Countries by Bot Traffic'].map(
            (tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 px-1 font-medium ${
                  activeTab === tab
                    ? 'text-blue-600 cursor-pointer border-b-2 border-blue-600'
                    : 'text-gray-500 hover:text-gray-700 cursor-pointer border-b-2 border-transparent'
                }`}
              >
                {tab}
              </button>
            )
          )}
        </div>

        {activeTab === 'Top Blocked IPs' && (
          <div className="flex items-center gap-4">
            <div className="relative w-[417px] h-[36px]">
              <Search className="absolute w-4 h-4 text-gray-500 transform -translate-y-1/2 left-3 top-1/2" />
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full h-full pl-9 pr-3 bg-gray-100 text-gray-900 rounded-[10px] focus:outline-none text-sm"
                placeholder="Search by IPs, ASN, Organization..."
                aria-label="Search"
              />
            </div>
            <Filter onClick={() => setShowFilter(true)} />
            {showFilter && (
              <FilterPopup
                onApply={handleApply}
                onClose={() => setShowFilter(false)}
              />
            )}
            <Export onClick={handleExport} />
          </div>
        )}
      </div>

      <div className="mt-6">
        {activeTab === 'Top Blocked IPs' && (
          <TopBlockedIps data={blockedIps} loading={loading} />
        )}
        {activeTab === 'Critical Application Paths' && (
          <CriticalApplicationPaths />
        )}
        {activeTab === 'Top Countries by Bot Traffic' && (
          <TopCountriesByBotTraffic />
        )}
      </div>
    </div>
  );
}
