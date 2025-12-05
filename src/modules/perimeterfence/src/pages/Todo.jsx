import React, { useState, useMemo } from 'react';
import { useTable, useRowSelect, usePagination } from 'react-table';
import {
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
} from 'lucide-react';
import InfoTooltip from '../../../../core/components/InfoTip';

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

// Add To Do Modal Component
const AddTodoModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg mx-4 bg-white rounded-lg shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800">Add To Do</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-100 transition"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* To Do Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              To Do Title
            </label>
            <input
              type="text"
              placeholder="Enter the title"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
          </div>

          {/* Scan History & Subdomain - Side by Side */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Scan History (Optional)
              </label>
              <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
                <option>Select the Scan History</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Subdomain (Optional)
              </label>
              <select className="w-full px-4 py-2.5 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
                <option>Select the Subdomain</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              rows={4}
              placeholder="Enter the Description"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-center px-6 py-4 bg-gray-50 rounded-b-lg">
          <button
            onClick={onClose}
            className="px-10 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition shadow-md"
          >
            Add To Do
          </button>
        </div>
      </div>
    </div>
  );
};

const TabsTableComponent = () => {
  const [activeTab, setActiveTab] = useState('todo');
  const [isModalOpen, setIsModalOpen] = useState(false);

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
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            )}
          </div>
        ),
      },
      { Header: () => <div className="flex items-center gap-2">Scan History <InfoTooltip text="..." /></div>, accessor: 'scanHistory' },
      { Header: () => <div className="flex items-center gap-2">Created On <InfoTooltip text="..." /></div>, accessor: 'createdOn' },
      { Header: () => <div className="flex items-center gap-2">Sub Domain <InfoTooltip text="..." /></div>, accessor: 'subDomain' },
      { Header: () => <div className="flex items-center gap-2">Description <InfoTooltip text="..." /></div>, accessor: 'description' },
    ],
    []
  );

  const table = useTable(
    { columns, data, initialState: { pageIndex: 0, pageSize: 50 } },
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
    <>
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
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by Keywords"
                    className="pl-9 pr-4 py-2 w-64 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button className="p-2 border border-gray-300 rounded-md hover:bg-gray-50">
                  <SlidersHorizontal className="w-4 h-4 text-gray-600" />
                </button>

                {/* Add To Do Button Opens Modal */}
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  <Plus className="w-4 h-4" />
                  To Do
                </button>

                <Pagination
                  from={from}
                  to={to}
                  totalRows={data.length}
                  pageIndex={pageIndex}
                  onPageChange={(newIndex) => table.gotoPage(newIndex)}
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
              <tbody {...getTableBodyProps()} className="bg-white divide-y divide-gray-200">
                {page.map((row) => {
                  prepareRow(row);
                  return (
                    <tr key={row.id} className="hover:bg-gray-50">
                      {row.cells.map((cell) => (
                        <td key={cell.id} className="px-6 py-4 text-sm text-gray-900">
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

      {/* Modal */}
      <AddTodoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default TabsTableComponent;