import React, { useState, useEffect } from 'react';
import {
  Search,
  SlidersHorizontal,
  Plus,
  Trash2,
  Filter,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  X,
  Upload,
  Edit3,
  FileText,
} from 'lucide-react';

// Custom Scan Icon from assets
import ScanIcon from '../..../../assets/scan.png'; // Adjust path if needed (e.g., src/assets/scan.svg)

import InfoTooltip from '../../../../core/components/InfoTip';

// Pagination Component
const Pagination = ({ from, to, totalRows, pageIndex, totalPages, onPageChange }) => {
  const canPreviousPage = pageIndex > 0;
  const canNextPage = pageIndex < totalPages - 1;

  return (
    <div className="flex items-center gap-3 text-sm text-gray-600">
      <span>
        {from}-{to} of {totalRows}
      </span>
      <div className="flex gap-1">
        <button
          onClick={() => onPageChange(pageIndex - 1)}
          disabled={!canPreviousPage}
          className={`p-1.5 rounded hover:bg-gray-100 ${
            !canPreviousPage ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={() => onPageChange(pageIndex + 1)}
          disabled={!canNextPage}
          className={`p-1.5 rounded hover:bg-gray-100 ${
            !canNextPage ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

// Tags Input Component
const TagsInput = ({ tags, setTags, placeholder = 'Add your Target' }) => {
  const [inputValue, setInputValue] = useState('');

  const addTag = (value) => {
    const trimmed = value.trim();
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed]);
    }
    setInputValue('');
  };

  const removeTag = (tagToRemove) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === 'Tab' || e.key === ',') {
      e.preventDefault();
      addTag(inputValue);
    } else if (e.key === 'Backspace' && inputValue === '' && tags.length > 0) {
      removeTag(tags[tags.length - 1]);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2 min-h-[42px] px-3 py-2 border border-gray-300 rounded-lg bg-white focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-200">
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-sm bg-blue-100 text-blue-800 rounded-full"
        >
          {tag}
          <button
            type="button"
            onClick={() => removeTag(tag)}
            className="text-blue-600 hover:text-blue-800"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </span>
      ))}
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => addTag(inputValue)}
        placeholder={tags.length === 0 ? placeholder : ''}
        className="flex-1 min-w-[180px] outline-none text-sm bg-transparent"
      />
    </div>
  );
};

// Add Target Modal - All 3 tabs
const AddTargetModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('add-target');

  const [targetTags, setTargetTags] = useState(['dnb.com']);
  const [description, setDescription] = useState('');
  const [ipTags, setIpTags] = useState(['192.168.1.1/24', '192.168.1.2']);
  const [fileType, setFileType] = useState('Text File');
  const [handleTags, setHandleTags] = useState([]);
  const [organization, setOrganization] = useState('');

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={onClose} />

      <div className="fixed inset-0 z-50 flex items-center justify-center px-4 my-10 overflow-y-auto">
        <div className="bg-white rounded-lg shadow-2xl w-full max-w-lg max-h-full overflow-y-auto">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Add Target</h2>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100">
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>

          <div className="flex border-b border-gray-200 -mx-6 px-6">
            <button
              onClick={() => setActiveTab('add-target')}
              className={`px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === 'add-target'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Add Target
            </button>
            <button
              onClick={() => setActiveTab('resolve-ip')}
              className={`px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === 'resolve-ip'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Resolve and Add IP Address
            </button>
            <button
              onClick={() => setActiveTab('import')}
              className={`px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === 'import'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Import
            </button>
          </div>

          <div className="p-6 space-y-6">
            {activeTab === 'add-target' && (
              <>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    Target
                    <InfoTooltip text="Enter one or more domains/hostnames" />
                  </label>
                  <TagsInput tags={targetTags} setTags={setTargetTags} placeholder="Add your Target" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Target Description (Optional)
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Enter the Description"
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </>
            )}

            {activeTab === 'resolve-ip' && (
              <>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    IP Address or CIDR
                    <InfoTooltip text="Enter IP addresses or CIDR ranges" />
                  </label>
                  <TagsInput tags={ipTags} setTags={setIpTags} placeholder="Add your IP Address or CIDR" />
                </div>

                <div className="flex justify-center">
                  <button className="px-8 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                    Resolve IP Address
                  </button>
                </div>
              </>
            )}

            {activeTab === 'import' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">File Type</label>
                  <select
                    value={fileType}
                    onChange={(e) => setFileType(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option>Text File</option>
                    <option>CSV File</option>
                  </select>
                </div>

                <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-sm text-blue-600 mb-2">Drag & Drop to upload files or Browse</p>
                  <p className="text-xs text-gray-500">Supported formats: .txt, .csv</p>
                </div>
              </>
            )}

            {(activeTab === 'add-target' || activeTab === 'resolve-ip') && (
              <>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                    HackerOne Target Team Handle
                    <InfoTooltip text="Optional HackerOne program handle" />
                  </label>
                  <TagsInput tags={handleTags} setTags={setHandleTags} placeholder="Add your Target" />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Target Organization (Optional)
                  </label>
                  <input
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Add your Target"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </>
            )}
          </div>

          <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-lg">
            <button
              onClick={onClose}
              className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100"
            >
              Cancel
            </button>
            <button className="px-6 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
              {activeTab === 'import' ? 'Upload' : 'Add Target'}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

// Main Component
const TargetTableComponent = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [pageIndex, setPageIndex] = useState(0);
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const pageSize = 50;

  const fetchTargets = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('http://34.180.30.199:8000/api/listTargets/');
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const result = await response.json();
      const resultsArray = result.results || result;
      if (!Array.isArray(resultsArray)) throw new Error('Invalid response format');

      const transformedData = resultsArray.map((item) => ({
        id: item.id,
        targetName: item.name || 'N/A',
        description: item.description || 'No description',
        addedDate: item.insert_date || 'N/A',
        addedDateHumanized: item.insert_date_humanized || 'N/A',
        lastScanned: item.start_scan_date_humanized || 'N/A',
        vulnCount: item.vuln_count,
        ipAddress: item.ip_address_cidr,
        project: item.project?.name || 'N/A',
      }));

      setData(transformedData);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching targets:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTargets();
  }, []);

  const filteredData = searchTerm
    ? data.filter((item) =>
        Object.values(item).some((value) =>
          String(value).toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
    : data;

  const totalPages = Math.ceil(filteredData.length / pageSize);
  const startIndex = pageIndex * pageSize;
  const endIndex = Math.min(startIndex + pageSize, filteredData.length);
  const currentPageData = filteredData.slice(startIndex, endIndex);
  const from = filteredData.length > 0 ? startIndex + 1 : 0;
  const to = endIndex;

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedRows(new Set());
    } else {
      const allIds = new Set(currentPageData.map((item) => item.id));
      setSelectedRows(allIds);
    }
    setSelectAll(!selectAll);
  };

  const handleSelectRow = (id) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRows(newSelected);
    setSelectAll(newSelected.size === currentPageData.length && currentPageData.length > 0);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-[1400px] mx-auto">
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <div className="flex-1">
              <p className="text-sm font-medium text-red-800">Error loading targets</p>
              <p className="text-sm text-red-600">{error}</p>
            </div>
            <button onClick={fetchTargets} className="px-4 py-2 text-sm bg-red-600 text-white rounded hover:bg-red-700">
              Retry
            </button>
          </div>
        )}

        <div className="bg-white rounded-t-lg border border-b-0 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={fetchTargets}
                disabled={loading}
                className="p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50"
              >
                <RefreshCw className={`w-5 h-5 text-gray-600 ${loading ? 'animate-spin' : ''}`} />
              </button>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by Keywords"
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setPageIndex(0);
                  }}
                  className="pl-9 pr-4 py-2 w-64 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <SlidersHorizontal className="w-4 h-4 text-gray-600" />
              </button>

              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium"
              >
                <Plus className="w-4 h-4" />
                Add
              </button>

              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-700">
                <Filter className="w-4 h-4" />
                Filter
              </button>

              <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium text-gray-700">
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </div>

            <Pagination from={from} to={to} totalRows={filteredData.length} pageIndex={pageIndex} totalPages={totalPages} onPageChange={setPageIndex} />
          </div>
        </div>

        <div className="bg-white rounded-b-lg border shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
                <span className="ml-3 text-gray-600">Loading targets...</span>
              </div>
            ) : filteredData.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16">
                <p className="text-gray-600 font-medium">No targets found</p>
                <p className="text-sm text-gray-500 mt-1">
                  {searchTerm ? 'Try adjusting your search' : 'Add your first target to get started'}
                </p>
              </div>
            ) : (
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider w-12">
                      <input
                        type="checkbox"
                        checked={selectAll}
                        onChange={handleSelectAll}
                        className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        Target Name
                        <InfoTooltip text="The domain or hostname that is being monitored/scanned." />
                      </div>
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        Description
                        <InfoTooltip text="User-defined description and scanning policy." />
                      </div>
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        Added Date
                        <InfoTooltip text="Date and time when the target was added." />
                      </div>
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        Last Scanned
                        <InfoTooltip text="Date and time of the most recent scan." />
                      </div>
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        Actions
                        <InfoTooltip text="Scan target, edit details, or view report." />
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {currentPageData.map((row) => (
                    <tr key={row.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <input
                          type="checkbox"
                          checked={selectedRows.has(row.id)}
                          onChange={() => handleSelectRow(row.id)}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        <a href="#" className="text-blue-600 hover:underline">
                          {row.targetName}
                        </a>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{row.description}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        <div className="flex flex-col">
                          <span>{row.addedDate}</span>
                          <span className="text-xs text-gray-500">{row.addedDateHumanized}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{row.lastScanned}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {/* Custom Scan Icon */}
                          <button
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Scan Target"
                          >
                            <img src={ScanIcon} alt="Scan" className="w-6 h-6" />
                          </button>

                          {/* Edit */}
                          <button
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit3 className="w-6 h-6 text-blue-600" />
                          </button>

                          {/* Document / View Details */}
                          <button
                            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            title="View Details"
                          >
                            <FileText className="w-6 h-6 text-blue-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>

      <AddTargetModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} />
    </div>
  );
};

export default TargetTableComponent;