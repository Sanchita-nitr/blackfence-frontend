import React from "react";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import FilterIcon from "../Assests/FilterIcon.svg";

export function DataLeaksHeader({
  page,
  total,
  itemsPerPage,
  onPageChange,
  onRefresh,
  onFilterClick,
  search,
  onSearchChange,
}) {
  const start = (page - 1) * itemsPerPage + 1;
  const end = Math.min(page * itemsPerPage, total);

  return (
    <div className="bg-white px-6 py-5 border-b border-gray-100">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Data Leaks</h2>

      {/* Search */}
      <div className="flex items-center justify-between mb-5">
        <div className="relative w-[400px] rounded-lg">
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by specific email, username, or employee ID"
            className="w-full border border-gray-200 rounded-lg py-2 pl-4 pr-4 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Pagination + Refresh */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <input type="checkbox" className="w-4 h-4 accent-blue-600" />
          <button
            onClick={onRefresh}
            className="p-2 rounded-md text-gray-500 hover:bg-gray-100"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button className="" onClick={onFilterClick}>
            <img src={FilterIcon} alt="Filter" title="Filter" />
          </button>

          <span className="text-sm text-gray-500">
            {total > 0 ? `${start}–${end} of ${total}` : "0 results"}
          </span>

          <div className="flex items-center">
            <button
              onClick={() => onPageChange(Math.max(page - 1, 1))}
              disabled={page === 1}
              className="p-1.5 border border-gray-200 rounded-md hover:bg-gray-50 text-gray-600 disabled:opacity-50"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => onPageChange(page + 1)}
              disabled={end >= total}
              className="p-1.5 border border-gray-200 rounded-md hover:bg-gray-50 text-gray-600 ml-1 disabled:opacity-50"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
