import React, { useState, useMemo } from 'react';
import { useTable, useRowSelect, usePagination } from 'react-table';
import {
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Plus,
} from 'lucide-react';

// Import your shared InfoTooltip
import InfoTooltip from '../../../../core/components/InfoTip';

// Pagination Component (unchanged)
const Pagination = ({ from, to, totalRows, pageIndex, onPageChange }) => {
  const totalPages = Math.ceil(totalRows / 50);
  const canPreviousPage = pageIndex > 0;
  const canNextPage = pageIndex < totalPages - 1;

  return (
    <div className="flex items-center gap-3 text-sm text-gray-600 ml-2">
      <span>
        {from}-{to} of {totalRows}
      </span>
      <div className="flex gap-1">
        <button
          onClick={() => onPageChange(pageIndex - 1)}
          disabled={!canPreviousPage}
          className={`p-1 rounded hover:bg-gray-100 ${
            !canPreviousPage ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={() => onPageChange(pageIndex + 1)}
          disabled={!canNextPage}
          className={`p-1 rounded hover:bg-gray-100 ${
            !canNextPage ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

const TabsTableComponent = () => {
  const [activeTab, setActiveTab] = useState('todo');

  // Sample data – 1137 rows
  const data = useMemo(
    () =>
      Array(1137)
        .fill(null)
        .map((_, index) => ({
          id: index + 1,
          projectName: 'Stark Enterprise',
          scanHistory: 'Default',
          createdOn: '02/09/2025, 08:00:00 AM',
          subDomain: 'Default',
          description: 'Loreum insium Lorem ipsum dolor sit...',
          hasEdit: index === 4,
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
            Project Name
            <InfoTooltip text="Name of the project or engagement." />
          </div>
        ),
        accessor: 'projectName',
        Cell: ({ row }) => (
          <div className="flex items-center gap-2">
            {row.original.projectName}
            {row.original.hasEdit && (
              <svg
                className="w-4 h-4 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
                />
              </svg>
            )}
          </div>
        ),
      },
      {
        Header: () => (
          <div className="flex items-center gap-2">
            Scan History
            <InfoTooltip text="The scan profile or policy used for this project." />
          </div>
        ),
        accessor: 'scanHistory',
      },
      {
        Header: () => (
          <div className="flex items-center gap-2">
            Created On
            <InfoTooltip text="Date and time when the project was created." />
          </div>
        ),
        accessor: 'createdOn',
      },
      {
        Header: () => (
          <div className="flex items-center gap-2">
            Sub Domain
            <InfoTooltip text="Scope definition for subdomains (e.g., Default, Include, Exclude)." />
          </div>
        ),
        accessor: 'subDomain',
      },
      {
        Header: () => (
          <div className="flex items-center gap-2">
            Description
            <InfoTooltip text="Short description or notes about the project." />
          </div>
        ),
        accessor: 'description',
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

  const tabs = [
    { id: 'todo', label: 'To Do' },
    { id: 'done', label: 'Done' },
    { id: 'important', label: 'Important' },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-[1400px] mx-auto bg-white rounded-lg border-2 border-gray-100 shadow-lg overflow-hidden">
        {/* Tabs Header */}
        <div className="border-b border-gray-200 bg-white">
          <div className="flex items-center justify-between px-6 pt-4">
            <div className="flex gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 text-sm font-medium transition-colors relative ${
                    activeTab === tab.id
                      ? 'text-blue-600'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>
                  )}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by Keywords"
                  className="pl-9 pr-4 py-2 w-64 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Filter */}
              <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-50">
                <SlidersHorizontal className="w-4 h-4 text-gray-600" />
              </button>

              {/* Add Button */}
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium">
                <Plus className="w-4 h-4" />
                To Do
              </button>

              {/* Pagination */}
              <Pagination
                from={from}
                to={to}
                totalRows={data.length}
                pageIndex={pageIndex}
                onPageChange={(newIndex) => table.setPageIndex(newIndex)}
              />
            </div>
          </div>
        </div>

        {/* Table */}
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
                      index % 2 === 1 ? 'bg-gray-50/50' : ''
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
  );
};

export default TabsTableComponent;