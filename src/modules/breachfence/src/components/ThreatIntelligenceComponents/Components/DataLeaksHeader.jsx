import React from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import FilterIcon from "../Assests/FilterIcon.svg";
import SearchIcon from "../Assests/search.svg";
import ReloadIcon from "../Assests/reloadIcon.svg";
import ExportAllIcon from "../Assests/exportAll.svg";
import GroupThreatIcon from "../Assests/groupThreats.svg";
import FilterIconFilled from "../Assests/filterFilled.svg";

export function DataLeaksHeader({
  page,
  total,
  itemsPerPage,
  onPageChange,
  onRefresh,
  onFilterClick,
  search,
  onSearchChange,
  onExportSelected,
  selectedCount = 0,
  allSelected = false,
  onToggleSelectAll,
  activeFilterCount = 0,
}) {
  const start = (page - 1) * itemsPerPage + 1;
  const end = Math.min(page * itemsPerPage, total);

  const handleClearSearch = () => {
    onSearchChange("");
  };

  return (
    <div className="bg-white px-2 py-5">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <h2 className="text-[#000000] font-bold text-[18px] leading-[24px] font-sans">
            Data Leaks
          </h2>
        </div>

        <div className="w-[417px] h-[44px] rounded-[10px] p-2 flex items-center bg-[#F5F5F5]">
          <img src={SearchIcon} alt="Search" className="w-5 h-5 ml-2 mr-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by specific email, username, or employee ID"
            className="w-full text-sm text-[#6B6B6B] bg-transparent outline-none placeholder:text-[#9CA3AF] font-medium"
          />
          {search && (
            <button
              onClick={handleClearSearch}
              className="ml-2 mr-2 p-1 hover:bg-gray-200 rounded-full transition-colors"
              title="Clear search"
            >
              <X className="w-4 h-4 text-[#6B6B6B]" />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="flex items-center gap-4">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={(e) => onToggleSelectAll(e.target.checked)}
            className="accent-blue-600 w-[15px] h-[15px]"
            title="Select All"
          />

          {selectedCount < 1 && (
            <button onClick={onRefresh}>
              <img src={ReloadIcon} alt="Reload" title="Reload" />
            </button>
          )}

          {/* {selectedCount > 0 && (
            <img
              src={GroupThreatIcon}
              alt="Group Threats"
              title="Group Threats"
            />
          )} */}

          {selectedCount > 0 && (
            <img
              src={ExportAllIcon}
              alt="Export All"
              title="Export All"
              className="ml-2 cursor-pointer"
              onClick={onExportSelected}
            />
          )}

          {selectedCount > 0 && (
            <div className="flex items-center gap-2 bg-[#ECF4FF] text-[#2C2C2C] px-3 py-2 rounded-2xl text-sm">
              {selectedCount} Selected
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <button onClick={onFilterClick} className="relative">
            <img
              src={activeFilterCount > 0 ? FilterIconFilled : FilterIcon}
              alt="Filter"
              title="Filter"
            />
            {/* Show count badge if filters are active */}
            {activeFilterCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#FF676B] text-[#FFFFFF] font-semibold rounded-full flex items-center justify-center w-6 h-6">
                {activeFilterCount}
              </span>
            )}
          </button>

          <span className="text-sm text-[#515151]">
            {total > 0 ? `${start}–${end} of ${total}` : "0 results"}
          </span>

          <div className="flex items-center">
            <button
              onClick={() => onPageChange(Math.max(page - 1, 1))}
              disabled={page === 1}
              className="p-1.5 rounded-md hover:bg-gray-50 text-gray-600 disabled:opacity-50"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => onPageChange(page + 1)}
              disabled={end >= total}
              className="p-1.5 rounded-md hover:bg-gray-50 text-gray-600 ml-1 disabled:opacity-50"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}