import React, { useState } from 'react';
import { Search, Filter, RefreshCw, Download, ChevronLeft, ChevronRight } from 'lucide-react';

// Filter Drawer Component
const FilterDrawer = ({ isOpen, onClose, onApply }) => {
  const [selectedFilters, setSelectedFilters] = useState({
    severity: [],
    type: [],
    status: []
  });

  const filterOptions = {
    severity: ['Critical', 'High', 'Medium', 'Low'],
    type: ['Fake Application', 'Phishing', 'Malware', 'Data Breach'],
    status: ['Active', 'Takedown Requested', 'Successful Takedown']
  };

  const handleFilterChange = (category, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter(v => v !== value)
        : [...prev[category], value]
    }));
  };

  const clearAll = () => {
    setSelectedFilters({ severity: [], type: [], status: [] });
  };

  const activeCount = Object.values(selectedFilters).flat().length;

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full w-80 bg-white shadow-2xl z-50 flex flex-col">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-semibold">Filters</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              ✕
            </button>
          </div>
          {activeCount > 0 && (
            <button onClick={clearAll} className="text-sm text-blue-600 hover:text-blue-700">
              Clear all ({activeCount})
            </button>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {Object.entries(filterOptions).map(([category, options]) => (
            <div key={category}>
              <h3 className="font-medium text-gray-900 mb-3 capitalize">{category}</h3>
              <div className="space-y-2">
                {options.map(option => (
                  <label key={option} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedFilters[category].includes(option)}
                      onChange={() => handleFilterChange(category, option)}
                      className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 border-t bg-gray-50">
          <button
            onClick={() => onApply(selectedFilters)}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </>
  );
};

// Main Header Component
const ThreatManagementHeader = ({
  page = 1,
  total = 1337,
  itemsPerPage = 50,
  onPageChange,
  onRefresh,
  onFilterClick,
  search = '',
  onSearchChange,
  onExportSelected,
  selectedCount = 0,
  allSelected = false,
  onToggleSelectAll,
  activeFilterCount = 0
}) => {
  const totalPages = Math.ceil(total / itemsPerPage);
  const startItem = (page - 1) * itemsPerPage + 1;
  const endItem = Math.min(page * itemsPerPage, total);

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between gap-4">
        {/* Left Section - Refresh */}
        <div className="flex items-center gap-3">
          <button
            onClick={onRefresh}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Refresh"
          >
            <RefreshCw className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Center Section - Search */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by Keywords"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Right Section - Filter, Export, Pagination */}
        <div className="flex items-center gap-3">
          <button
            onClick={onFilterClick}
            className="relative flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Filter className="w-4 h-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Filter</span>
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          {selectedCount > 0 && (
            <>
              <span className="text-sm font-medium text-gray-700">
                {selectedCount} selected
              </span>
              <button
                onClick={onExportSelected}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span className="text-sm font-medium">Export</span>
              </button>
            </>
          )}

          <div className="flex items-center gap-2 pl-3 border-l">
            <span className="text-sm text-gray-600">
              {startItem}-{endItem} of {total}
            </span>
            <button
              onClick={() => onPageChange(page - 1)}
              disabled={page === 1}
              className="p-1 hover:bg-gray-100 rounded disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={() => onPageChange(page + 1)}
              disabled={page === totalPages}
              className="p-1 hover:bg-gray-100 rounded disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Demo Component
export default function App() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [filters, setFilters] = useState({ severity: [], type: [], status: [] });
  const [selectedIds, setSelectedIds] = useState([]);

  const threats = [
    { id: 1, title: 'APGB @Passbook', type: 'Fake Application', severity: 'Critical', date: '02/09/2025', status: 'Active' },
    { id: 2, title: 'APGB @Passbook', type: 'Fake Application', severity: 'Medium', date: '02/09/2025', status: 'Takedown Requested' },
    { id: 3, title: 'APGB @Passbook', type: 'Fake Application', severity: 'Critical', date: '02/09/2025', status: 'Successful Takedown' },
    { id: 4, title: 'APGB @Passbook', type: 'Fake Application', severity: 'High', date: '02/09/2025', status: 'Successful Takedown' }
  ];

  const activeFilterCount = Object.values(filters).flat().length;

  const toggleSelectAll = () => {
    setSelectedIds(selectedIds.length === threats.length ? [] : threats.map(t => t.id));
  };

  const getSeverityColor = (severity) => {
    const colors = {
      Critical: 'bg-red-100 text-red-700 border-red-200',
      High: 'bg-orange-100 text-orange-700 border-orange-200',
      Medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      Low: 'bg-green-100 text-green-700 border-green-200'
    };
    return colors[severity] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <FilterDrawer
        isOpen={filterDrawerOpen}
        onClose={() => setFilterDrawerOpen(false)}
        onApply={(selectedFilters) => {
          setFilters(selectedFilters);
          setFilterDrawerOpen(false);
        }}
      />

      <ThreatManagementHeader
        page={page}
        total={1337}
        itemsPerPage={50}
        onPageChange={setPage}
        onRefresh={() => console.log('Refreshing...')}
        onFilterClick={() => setFilterDrawerOpen(true)}
        search={search}
        onSearchChange={setSearch}
        onExportSelected={() => console.log('Exporting selected:', selectedIds)}
        selectedCount={selectedIds.length}
        allSelected={selectedIds.length === threats.length && threats.length > 0}
        onToggleSelectAll={toggleSelectAll}
        activeFilterCount={activeFilterCount}
      />

      <div className="p-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedIds.length === threats.length && threats.length > 0}
                    onChange={toggleSelectAll}
                    className="w-4 h-4 text-blue-600 rounded border-gray-300"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Threat Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Threat Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Severity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Request Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Success Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status / Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {threats.map((threat) => (
                <tr key={threat.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedIds.includes(threat.id)}
                      onChange={() => {
                        setSelectedIds(prev =>
                          prev.includes(threat.id)
                            ? prev.filter(id => id !== threat.id)
                            : [...prev, threat.id]
                        );
                      }}
                      className="w-4 h-4 text-blue-600 rounded border-gray-300"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">📘</span>
                      <span className="text-sm font-medium text-gray-900">{threat.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {threat.type}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full border ${getSeverityColor(threat.severity)}`}>
                      {threat.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {threat.date}, 08:00:00 AM
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {threat.date}, 08:00:00 AM
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {threat.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}