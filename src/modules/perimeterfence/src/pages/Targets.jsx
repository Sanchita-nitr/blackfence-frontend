import React, { useMemo } from 'react';
import { useTable, useRowSelect, usePagination } from 'react-table';
import {
  Search,
  SlidersHorizontal,
  Plus,
  Trash2,
  Filter,
  RefreshCw,
  Info,
  ChevronLeft,
  ChevronRight,
  Target,
  Copy,
} from 'lucide-react';

// Import the shared InfoTooltip
import InfoTooltip from '../../../../core/components/InfoTip';

// Pagination Component (unchanged)
const Pagination = ({ from, to, totalRows, pageIndex, onPageChange }) => {
  const totalPages = Math.ceil(totalRows / 50);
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

const TargetTableComponent = () => {
  // Dummy data (1137 rows)
  const data = useMemo(
    () =>
      Array(1137)
        .fill(null)
        .map((_, index) => ({
          id: index + 1,
          targetName:
            index % 3 === 0
              ? 'Dnb.com'
              : index % 3 === 1
              ? 'Microsoft.com'
              : 'Google.com',
          description: '30 days, Blocking',
          addedDate: '2025/09/19T14:29:50Z',
          lastScanned: '2025/09/19T14:29:50Z',
        })),
    []
  );

  const columns = useMemo(
    () => [
      {
        Header: ({ getToggleAllRowsSelectedProps }) => (
          <input
            type="checkbox"
            {...getToggleAllRowsSelectedProps()}
            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
        ),
        accessor: 'selection',
        Cell: ({ row }) => (
          <input
            type="checkbox"
            {...row.getToggleRowSelectedProps()}
            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
        ),
        disableSortBy: true,
        width: 50,
      },
      {
        Header: () => (
          <div className="flex items-center gap-2">
            Target Name
            <InfoTooltip text="The domain or hostname that is being monitored/scanned." />
          </div>
        ),
        accessor: 'targetName',
        Cell: ({ value }) => (
          <a href="#" className="text-blue-600 hover:underline">
            {value}
          </a>
        ),
      },
      {
        Header: () => (
          <div className="flex items-center gap-2">
            Description
            <InfoTooltip text="User-defined description and scanning policy (e.g., duration and action)." />
          </div>
        ),
        accessor: 'description',
      },
      {
        Header: () => (
          <div className="flex items-center gap-2">
            Added Date
            <InfoTooltip text="Date and time when the target was added to the system." />
          </div>
        ),
        accessor: 'addedDate',
      },
      {
        Header: () => (
          <div className="flex items-center gap-2">
            Last Scanned
            <InfoTooltip text="Date and time of the most recent scan for this target." />
          </div>
        ),
        accessor: 'lastScanned',
      },
      {
        Header: () => (
          <div className="flex items-center gap-2">
            Actions
            <InfoTooltip text="Quick actions available for the target (view details, duplicate, etc.)." />
          </div>
        ),
        accessor: 'actions',
        Cell: () => (
          <div className="flex items-center gap-2">
            <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded border border-blue-200">
              <Target className="w-4 h-4" />
            </button>
            <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded border border-blue-200">
              <Copy className="w-4 h-4" />
            </button>
          </div>
        ),
        disableSortBy: true,
      },
    ],
    []
  );

  const table = useTable(
    {
      columns,
      data,
      initialState: { pageIndex: 0, pageSize: 50 },
    },
    usePagination,
    useRowSelect
  );

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    page,
    prepareRow,
    state: { pageIndex, pageSize },
  } = table;

  const from = pageIndex * pageSize + 1;
  const to = Math.min((pageIndex + 1) * pageSize, data.length);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-[1400px] mx-auto">
        {/* Header Actions */}
        <div className="bg-white rounded-t-lg border border-b-0 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button className="p-2 rounded-lg hover:bg-gray-100">
                <RefreshCw className="w-5 h-5 text-gray-600" />
              </button>

              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by Keywords"
                  className="pl-9 pr-4 py-2 w-64 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                <SlidersHorizontal className="w-4 h-4 text-gray-600" />
              </button>

              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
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

            <Pagination
              from={from}
              to={to}
              totalRows={data.length}
              pageIndex={pageIndex}
              onPageChange={(newIndex) => table.setPageIndex(newIndex)}
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-b-lg border shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table {...getTableProps()} className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                {headerGroups.map((headerGroup) => (
                  <tr {...headerGroup.getHeaderGroupProps()}>
                    {headerGroup.headers.map((column) => (
                      <th
                        {...column.getHeaderProps()}
                        className={`px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider ${
                          column.id === 'selection' ? 'w-12' : ''
                        }`}
                      >
                        {column.render('Header')}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody
                {...getTableBodyProps()}
                className="bg-white divide-y divide-gray-200"
              >
                {page.map((row, index) => {
                  prepareRow(row);
                  return (
                    <tr
                      {...row.getRowProps()}
                      className={`hover:bg-gray-50 transition-colors ${
                        index === 0 ? 'bg-blue-50' : ''
                      }`}
                    >
                      {row.cells.map((cell) => (
                        <td
                          {...cell.getCellProps()}
                          className="px-6 py-4 text-sm text-gray-900"
                        >
                          {cell.render('Cell')}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TargetTableComponent;