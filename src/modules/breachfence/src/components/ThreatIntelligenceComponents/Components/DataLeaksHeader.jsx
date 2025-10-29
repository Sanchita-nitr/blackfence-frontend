import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import FilterIcon from "../Assests/FilterIcon.svg";
import SearchIcon from "../Assests/search.svg";
import ReloadIcon from "../Assests/reloadIcon.svg";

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
    <div className="bg-white px-6 py-5">
      {/* Top Row: Title + Search */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">
        <h2 className="text-[#000000] font-bold w-[98px] h-[24px] text-[18px] leading-[24px] font-sans">
          Data Leaks
        </h2>

        <div className="w-[417px] h-[44px] rounded-[10px] p-2 flex items-center bg-[#F5F5F5]">
          <img src={SearchIcon} alt="Search" className="w-5 h-5 ml-2 mr-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by specific email, username, or employee ID"
            className="w-full h-full text-sm text-[#6B6B6B] bg-transparent outline-none placeholder:text-[#9CA3AF] font-medium"
          />
        </div>
      </div>

      {/* Bottom Row: Checkbox + Reload | Filter + Pagination */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        {/* Left side */}
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            className="w-[18px] h-[18px] text-[#000] accent-blue-600"
          />
          <button onClick={onRefresh} className="w-[42px] h-[48px]">
            <img src={ReloadIcon} alt="Reload" title="Reload" />
          </button>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <button onClick={onFilterClick}>
            <img src={FilterIcon} alt="Filter" title="Filter" />
          </button>

          <span className="text-sm text-[#515151]">
            {total > 0 ? `${start}–${end} of ${total}` : "0 results"}
          </span>

          <div className="flex items-center">
            <button
              onClick={() => onPageChange(Math.max(page - 1, 1))}
              disabled={page === 1}
              className="p-1.5  rounded-md hover:bg-gray-50 text-gray-600 disabled:opacity-50"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => onPageChange(page + 1)}
              disabled={end >= total}
              className="p-1.5  rounded-md hover:bg-gray-50 text-gray-600 ml-1 disabled:opacity-50"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
