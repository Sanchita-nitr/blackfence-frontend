import React, { useState, useMemo } from 'react';
import { useReactTable, getCoreRowModel, getPaginationRowModel, flexRender } from '@tanstack/react-table';
import { RefreshCw, Search, SlidersHorizontal, Trash2, Download, Info } from 'lucide-react';
import Pagination from '../../../../core/components/pagination';

const ProjectTable = () => {
  const [rowSelection, setRowSelection] = useState({});

  // Generate mock data
  const data = useMemo(() => 
    Array(1137).fill(null).map((_, i) => ({
      id: i,
      projectName: 'Stark Enterprise',
      status: i % 3 === 0 ? 'Current Project' : 'Completed Project',
      createdOn: '02/09/2025, 08:00:00 AM',
      slug: 'Default'
    })),
    []
  );

  const columns = useMemo(() => [
    {
      id: 'select',
      header: ({ table }) => (
        <input
          type="checkbox"
          checked={table.getIsAllRowsSelected()}
          indeterminate={table.getIsSomeRowsSelected()}
          onChange={table.getToggleAllRowsSelectedHandler()}
          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
      ),
      cell: ({ row }) => (
        <input
          type="checkbox"
          checked={row.getIsSelected()}
          onChange={row.getToggleSelectedHandler()}
          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
        />
      ),
      size: 50,
    },
    {
      accessorKey: 'projectName',
      header: () => (
        <div className="flex items-center gap-1.5">
          Project Name
          {/* <Info className="w-4 h-4 text-blue-500" /> */}
        </div>
      ),
      cell: ({ getValue }) => (
        <span className="font-medium text-gray-900">{getValue()}</span>
      ),
    },
    {
      accessorKey: 'status',
      header: () => (
        <div className="flex items-center gap-1.5">
          Status
          {/* <Info className="w-4 h-4 text-blue-500" /> */}
        </div>
      ),
      cell: ({ getValue }) => {
        const status = getValue();
        const isCurrentProject = status === 'Current Project';
        return (
          <span className={`inline-flex px-2.5 py-1 rounded-md text-xs font-medium ${
            isCurrentProject 
              ? 'bg-green-50 text-green-700 border border-green-200' 
              : 'bg-gray-50 text-gray-700 border border-gray-200'
          }`}>
            {status}
          </span>
        );
      },
    },
    {
      accessorKey: 'createdOn',
      header: () => (
        <div className="flex items-center gap-1.5">
          Created On
          {/* <Info className="w-4 h-4 text-blue-500" /> */}
        </div>
      ),
    },
    {
      accessorKey: 'slug',
      header: () => (
        <div className="flex items-center gap-1.5">
          Slug
          {/* <Info className="w-4 h-4 text-blue-500" /> */}
        </div>
      ),
    },
    {
      id: 'actions',
      header: () => (
        <div className="flex items-center gap-1.5">
          Quick Action
          {/* <Info className="w-4 h-4 text-blue-500" /> */}
        </div>
      ),
      cell: () => (
        <div className="flex items-center gap-2">
          <button className="p-1.5 hover:bg-blue-50 rounded transition-colors border border-gray-200">
            <Trash2 className="w-4 h-4 text-blue-500" />
          </button>
          <button className="p-1.5 hover:bg-blue-50 rounded transition-colors border border-gray-200">
            <Download className="w-4 h-4 text-blue-500" />
          </button>
        </div>
      ),
      size: 120,
    },
  ], []);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onRowSelectionChange: setRowSelection,
    state: {
      rowSelection,
    },
    initialState: {
      pagination: {
        pageSize: 50,
      },
    },
  });

  const pageIndex = table.getState().pagination.pageIndex;
  const pageSize = table.getState().pagination.pageSize;
  const from = pageIndex * pageSize + 1;
  const to = Math.min((pageIndex + 1) * pageSize, data.length);

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      <div className="max-w-[1400px] mx-auto">
        <div className="bg-white rounded-lg shadow-sm border-2">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b-2 border bg-blue-50">
            <div className="flex items-center gap-2">
              <button className="p-1.5 hover:bg-blue-100 rounded transition-colors">
                <RefreshCw className="w-5 h-5 text-gray-700" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-300 rounded">
                <Search className="w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by Keywords"
                  className="text-sm text-gray-600 outline-none w-40"
                />
              </div>
              
              <button className="p-1.5 hover:bg-blue-100 rounded transition-colors border border-gray-300 bg-white">
                <SlidersHorizontal className="w-5 h-5 text-gray-700" />
              </button>
              
              <div className="flex items-center gap-2 pl-3 border-l-2 border-gray-300">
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
            <table className="w-full">
              <thead>
                {table.getHeaderGroups().map(headerGroup => (
                  <tr key={headerGroup.id} className="border-b border-gray-200 bg-gray-50">
                    {headerGroup.headers.map(header => (
                      <th
                        key={header.id}
                        className="text-left px-4 py-3 text-sm font-semibold text-gray-700"
                        style={{ width: header.getSize() !== 150 ? header.getSize() : 'auto' }}
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {table.getRowModel().rows.map((row, idx) => (
                  <tr
                    key={row.id}
                    className={`border-b border-gray-200 hover:bg-gray-50 transition-colors ${
                      idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    }`}
                  >
                    {row.getVisibleCells().map(cell => (
                      <td key={cell.id} className="px-4 py-3 text-sm text-gray-700">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectTable;