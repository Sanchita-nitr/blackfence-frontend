import React, { useState } from 'react';
import { Upload, ChevronLeft, ChevronRight, Plus, Trash2, SlidersHorizontal } from 'lucide-react';
import InfoTooltip from '../../../../core/components/InfoTip';

// Mock component - replace with your actual import
const PeriodDropdown = ({ isOpen, selectedPeriod, onToggle, onSelect, onClose }) => (
  <div className="relative inline-block">
    <button
      onClick={onToggle}
      className="px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50"
    >
      {selectedPeriod}
    </button>
    {isOpen && (
      <>
        <div className="fixed inset-0 z-10" onClick={onClose} />
        <div className="absolute right-0 z-20 mt-1 bg-white border border-gray-300 rounded shadow-lg w-36">
          {['Last 24h', 'Last 7d', 'Last 30d', 'Custom'].map((period) => (
            <button
              key={period}
              onClick={() => onSelect(period)}
              className="block w-full px-4 py-2 text-sm text-left hover:bg-gray-100"
            >
              {period}
            </button>
          ))}
        </div>
      </>
    )}
  </div>
);

const SubdomainTable = () => {
  const [activeTab, setActiveTab] = useState('Subdomains');
  const [kpiOpen, setKpiOpen] = useState(false);
  const [kpiPeriod, setKpiPeriod] = useState('Last 30d');
  const [selectedRows, setSelectedRows] = useState(new Set([]));
  const [currentPage, setCurrentPage] = useState(1);
  const [showScreenshots, setShowScreenshots] = useState(true);

  const tabs = ['Subdomains', 'Screenshots', 'Directories', 'Visualization'];
  
  // Mock screenshots data
  const screenshots = Array(9).fill(null).map((_, i) => ({
    id: i,
    title: 'Unofficial Android app',
    source: 'BRINSmobile',
    url: 'apkpure.com',
    images: [
      'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400',
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400',
      'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?w=400'
    ]
  }));
  
  const data = Array(9).fill(null).map((_, i) => ({
    id: i,
    subdomain: 'Name 1',
    status: 200,
    title: 'Lowyr wueur wrugu',
    ip: '11.234.445',
    ports: '56/https',
    contentLength: '6678',
    screenshot: 'Img.1',
    responseTime: '2025/09, 19T14:29:50Z'
  }));

  const toggleRow = (id) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRows(newSelected);
  };

  const toggleAll = () => {
    if (selectedRows.size === data.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(data.map(d => d.id)));
    }
  };

  return (
    <div className="w-full h-screen p-6 bg-gray-50">
      <div className="h-full bg-white border-2 border-gray-100 rounded-lg">
        {/* Header with Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex items-center justify-between px-6 py-3">
            <div className="flex gap-8">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setShowScreenshots(tab === 'Screenshots');
                  }}
                  className={`pb-3 text-sm font-medium transition-colors relative ${
                    activeTab === tab
                      ? 'text-blue-600 border-b-2 border-blue-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder={showScreenshots ? "Search by http" : "Search by Keywords"}
                  className="w-64 px-4 py-1.5 text-sm border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                />
              </div>
              <button className="p-1.5 border border-gray-300 rounded hover:bg-gray-50">
                <SlidersHorizontal className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-1.5 border border-gray-300 rounded hover:bg-gray-50">
                <Plus className="w-4 h-4 text-gray-600" />
              </button>
              <button className="p-1.5 border border-gray-300 rounded hover:bg-gray-50">
                <Trash2 className="w-4 h-4 text-gray-600" />
              </button>
              <div className="flex items-center gap-2 px-3 py-1 text-sm text-gray-600">
                <span>1-50 of 1137</span>
                <button className="p-0.5 hover:bg-gray-100 rounded">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button className="p-0.5 hover:bg-gray-100 rounded">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="overflow-auto" style={{ height: 'calc(100% - 60px)' }}>
          {showScreenshots ? (
            // Screenshots View
            <div className="grid grid-cols-2 gap-6 p-6">
              {/* Left Column - List */}
              <div className="space-y-3">
                {screenshots.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-gray-100 rounded-lg hover:bg-gray-200 cursor-pointer transition-colors"
                  >
                    <div className="text-sm font-medium text-gray-900">
                      {item.title} <span className="text-gray-600">of {item.source} found on {item.url}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Column - Screenshots */}
              <div>
                <h3 className="mb-4 text-sm font-medium text-gray-700">Screenshots</h3>
                <div className="grid grid-cols-3 gap-4">
                  {screenshots[0].images.map((img, idx) => (
                    <div key={idx} className="aspect-[3/4] bg-gray-200 rounded-lg overflow-hidden">
                      <img
                        src={img}
                        alt={`Screenshot ${idx + 1}`}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            // Table View
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                <tr>
                  <th className="px-4 py-3 text-left w-12">
                    <input
                      type="checkbox"
                      checked={selectedRows.size === data.length}
                      onChange={toggleAll}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">
                    <div className="flex items-center">
                      Subdomain
                      <InfoTooltip text="Subdomain information" />
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">
                    <div className="flex items-center">
                      Status
                      <InfoTooltip text="HTTP status code" />
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">
                    <div className="flex items-center">
                      Title
                      <InfoTooltip text="Page title" />
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">
                    <div className="flex items-center">
                      IP
                      <InfoTooltip text="IP address" />
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">
                    <div className="flex items-center">
                      Ports
                      <InfoTooltip text="Open ports" />
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">
                    <div className="flex items-center">
                      Content Length
                      <InfoTooltip text="Response size" />
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">
                    <div className="flex items-center">
                      Screenshot
                      <InfoTooltip text="Page screenshot" />
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">
                    <div className="flex items-center">
                      Response Time
                      <InfoTooltip text="Time of response" />
                    </div>
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-700">
                    <div className="flex items-center">
                      Action
                      <InfoTooltip text="Export data" />
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {data.map((row) => (
                  <tr
                    key={row.id}
                    className={`hover:bg-gray-50 ${selectedRows.has(row.id) ? 'bg-blue-50' : ''}`}
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedRows.has(row.id)}
                        onChange={() => toggleRow(row.id)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">{row.subdomain}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{row.status}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{row.title}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{row.ip}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{row.ports}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{row.contentLength}</td>
                    <td className="px-4 py-3">
                      <a href="#" className="text-sm text-blue-600 hover:underline">
                        {row.screenshot}
                      </a>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">{row.responseTime}</td>
                    <td className="px-4 py-3">
                      <button className="p-1.5 hover:bg-gray-100 rounded" title="Export">
                        <Upload className="w-4 h-4 text-gray-600" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default SubdomainTable;