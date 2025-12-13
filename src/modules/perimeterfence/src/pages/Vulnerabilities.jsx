import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Search, ArrowUpDown, RefreshCw, AlertCircle } from 'lucide-react';

// Styling
const severityColors = {
  Critical: 'bg-pink-100 text-pink-700 border-pink-200',
  High: 'bg-orange-100 text-orange-700 border-orange-200',
  Medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  Low: 'bg-green-100 text-green-700 border-green-200',
};

const statusColors = {
  Open: 'bg-green-100 text-green-700',
  Closed: 'bg-gray-100 text-gray-600',
};

export default function Vulnerabilities() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [globalFilter, setGlobalFilter] = useState('');
  const [pageIndex, setPageIndex] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);
  const [rowSelection, setRowSelection] = useState(new Set());
  const [selectAll, setSelectAll] = useState(false);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  
  const pageSize = 10;

  // Fetch vulnerabilities from API
  const fetchVulnerabilities = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        project: 'default',
        format: 'datatables',
        draw: '1',
        start: (pageIndex * pageSize).toString(),
        length: pageSize.toString(),
      });

      const columns = [
        'id', 'source', 'type', 'name', 'cvss_metrics', 'tags', 'hackerone_report_id',
        'severity', 'cvss_score', 'cve_ids', 'cwe_ids', 'http_url', 'description',
        'references', 'discovered_date', 'open_status', 'hackerone_report_id',
        'extracted_results', 'curl_command', 'matcher_name', 'request', 'response',
        'template', 'template_url', 'template_id', 'impact', 'remediation', 'is_gpt_used'
      ];

      columns.forEach((col, index) => {
        const searchable = index < 20 ? 'true' : 'false';
        const orderable = index !== 16 ? 'true' : 'false';
        
        params.append(`columns[${index}][data]`, col);
        params.append(`columns[${index}][name]`, '');
        params.append(`columns[${index}][searchable]`, searchable);
        params.append(`columns[${index}][orderable]`, orderable);
        params.append(`columns[${index}][search][value]`, '');
        params.append(`columns[${index}][search][regex]`, 'false');
      });

      params.append('order[0][column]', '7'); // severity
      params.append('order[0][dir]', 'desc');

      if (globalFilter) {
        params.append('search[value]', globalFilter);
        params.append('search[regex]', 'false');
      } else {
        params.append('search[value]', '');
        params.append('search[regex]', 'false');
      }

      params.append('_', Date.now().toString());

      const response = await fetch(
        `http://34.180.30.199:8000/api/listVulnerability/?${params.toString()}`
      );

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const result = await response.json();

      // Transform API data
      const transformedData = result.data.map((item) => {
        // For HTTP vulnerabilities → use http_url, otherwise fallback to template_id or ID
        const vulnerabilityValue =
          item.type?.toLowerCase() === 'http' && item.http_url
            ? item.http_url
            : item.template_id || `URL.${item.id}`;

        return {
          id: item.id,
          source: item.source?.toUpperCase() || 'NUCLEI',
          title: item.name || 'N/A',
          type: item.type || 'http',
          severity: item.severity || 'Unknown',
          vulnerability: vulnerabilityValue,           // ← new field
          status: item.open_status ? 'Open' : 'Closed',
          discoveredDate: item.discovered_date || 'N/A',
          description: item.description || '',
          cvssScore: item.cvss_score || null,
          templateUrl: item.template_url || '',
        };
      });

      setData(transformedData);
      setTotalRecords(result.recordsTotal || result.recordsFiltered || 0);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching vulnerabilities:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVulnerabilities();
  }, [pageIndex, globalFilter]);

  // Local sorting
  const sortedData = [...data].sort((a, b) => {
    if (!sortConfig.key) return 0;
    const aVal = a[sortConfig.key];
    const bVal = b[sortConfig.key];
    if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  // Selection logic remains unchanged
  const handleSelectAll = () => {
    if (selectAll) {
      setRowSelection(new Set());
    } else {
      const allIds = new Set(sortedData.map(item => item.id));
      setRowSelection(allIds);
    }
    setSelectAll(!selectAll);
  };

  const handleSelectRow = (id) => {
    const newSelected = new Set(rowSelection);
    if (newSelected.has(id)) newSelected.delete(id);
    else newSelected.add(id);
    setRowSelection(newSelected);
    setSelectAll(newSelected.size === sortedData.length);
  };

  const totalPages = Math.ceil(totalRecords / pageSize);
  const canPreviousPage = pageIndex > 0;
  const canNextPage = pageIndex < totalPages - 1;

  return (
    <div className="w-full bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Error */}
      {error && (
        <div className="mx-6 mt-4 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <div>
            <p className="text-sm font-medium text-red-800">Error loading vulnerabilities</p>
            <p className="text-sm text-red-600">{error}</p>
          </div>
          <button
            onClick={fetchVulnerabilities}
            className="ml-auto px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
        <div className="flex items-center gap-4">
          <button 
            onClick={fetchVulnerabilities}
            disabled={loading}
            className="p-2 hover:bg-gray-100 rounded-lg disabled:opacity-50"
          >
            <RefreshCw className={`w-5 h-5 text-gray-600 ${loading ? 'animate-spin' : ''}`} />
          </button>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search vulnerabilities..."
              value={globalFilter}
              onChange={(e) => {
                setGlobalFilter(e.target.value);
                setPageIndex(0);
              }}
              className="pl-10 pr-4 py-2 w-80 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-600">
          <span className="font-medium">
            {totalRecords > 0 ? pageIndex * pageSize + 1 : 0}-
            {Math.min((pageIndex + 1) * pageSize, totalRecords)}{' '}
            of {totalRecords.toLocaleString()}
          </span>

          <button
            onClick={() => setPageIndex(prev => prev - 1)}
            disabled={!canPreviousPage}
            className="p-2 hover:bg-gray-100 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            onClick={() => setPageIndex(prev => prev + 1)}
            disabled={!canNextPage}
            className="p-2 hover:bg-gray-100 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
            <span className="ml-3 text-gray-600">Loading vulnerabilities...</span>
          </div>
        ) : sortedData.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <AlertCircle className="w-12 h-12 text-gray-400 mb-3" />
            <p className="text-gray-600 font-medium">No vulnerabilities found</p>
            <p className="text-sm text-gray-500 mt-1">
              {globalFilter ? 'Try adjusting your search' : 'No vulnerabilities to display'}
            </p>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <input
                    type="checkbox"
                    checked={selectAll}
                    onChange={handleSelectAll}
                    className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('source')}
                >
                  <div className="flex items-center gap-1">
                    Source
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('title')}
                >
                  <div className="flex items-center gap-1">
                    Title
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('severity')}
                >
                  <div className="flex items-center gap-1">
                    Severity
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                {/* ← RENAMED COLUMN */}
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('vulnerability')}
                >
                  <div className="flex items-center gap-1">
                    Vulnerability
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('status')}
                >
                  <div className="flex items-center gap-1">
                    Status
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-gray-200">
              {sortedData.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-900">
                    <input
                      type="checkbox"
                      checked={rowSelection.has(row.id)}
                      onChange={() => handleSelectRow(row.id)}
                      className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    <span className="font-medium">{row.source}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    <span className="block max-w-md truncate">{row.title}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${
                        severityColors[row.severity] || ''
                      }`}
                    >
                      {row.severity}
                    </span>
                  </td>
                  {/* ← NOW SHOWS http_url FOR HTTP VULNS */}
                  <td className="px-6 py-4 text-sm text-gray-900">
                    <a 
                      href={row.vulnerability.startsWith('http') ? row.vulnerability : '#'}
                      target={row.vulnerability.startsWith('http') ? '_blank' : undefined}
                      rel={row.vulnerability.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-blue-600 hover:underline break-all"
                    >
                      {row.vulnerability}
                    </a>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        statusColors[row.status] || ''
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}