import React, { useState, useMemo } from 'react';
import { useReactTable, getCoreRowModel, getPaginationRowModel, flexRender } from '@tanstack/react-table';
import { Plus, Trash2, Upload, Filter, RefreshCw, Info } from 'lucide-react';
import Pagination from '../../../..//core/components/pagination';

const PerimeterTable = () => {
  const [rowSelection, setRowSelection] = useState({});

  // Generate mock data (simulating 1137 total rows)
  const data = useMemo(() => 
    Array(1137).fill(null).map((_, i) => ({
      id: i,
      organisation: `Name ${(i % 5) + 1}`,
      description: '30 days, Blocking',
      totalTargets: (209372 + i * 100).toString(),
      date: '2025/09/19T14:29:50Z'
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
      size: 48,
    },
    {
      accessorKey: 'organisation',
      header: () => (
        <div className="flex items-center gap-1">
          Organisation
          <button className="p-0.5 hover:bg-gray-200 rounded">
            {/* <Info className="w-4 h-4 text-blue-600" /> */}
          </button>
        </div>
      ),
    },
    {
      accessorKey: 'description',
      header: () => (
        <div className="flex items-center gap-1">
          Description
          <button className="p-0.5 hover:bg-gray-200 rounded">
            {/* <Info className="w-4 h-4 text-blue-600" /> */}
          </button>
        </div>
      ),
    },
    {
      accessorKey: 'totalTargets',
      header: 'Total Targets',
    },
    {
      accessorKey: 'date',
      header: 'Date Ranges',
    },
    {
      id: 'actions',
      header: () => (
        <div className="flex items-center gap-1">
          Actions
          <button className="p-0.5 hover:bg-gray-200 rounded">
            {/* <Info className="w-4 h-4 text-blue-600" /> */}
          </button>
        </div>
      ),
      cell: () => (
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Upload className="w-4 h-4 text-gray-600" />
        </button>
      ),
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
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <RefreshCw className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Filter className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Plus className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Trash2 className="w-5 h-5 text-gray-600" />
              </button>
              
              <div className="flex items-center gap-3 ml-3 pl-3 border-l border-gray-200">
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
                  <tr key={headerGroup.id} className="bg-gray-50 border-b border-gray-200">
                    {headerGroup.headers.map(header => (
                      <th
                        key={header.id}
                        className="text-left px-4 py-3 text-sm font-medium text-gray-700"
                        style={{ width: header.getSize() }}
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
              <tbody className="divide-y divide-gray-200">
                {table.getRowModel().rows.map(row => (
                  <tr
                    key={row.id}
                    className={`hover:bg-gray-50 transition-colors ${
                      row.getIsSelected() ? 'bg-blue-50' : ''
                    }`}
                  >
                    {row.getVisibleCells().map(cell => (
                      <td key={cell.id} className="px-4 py-4 text-sm text-gray-900">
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

export default PerimeterTable;