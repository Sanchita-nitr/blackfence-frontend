import React, { useEffect, useState } from "react";
import { DataLeaksHeader } from "../../components/ThreatIntelligenceComponents/Components/DataLeaksHeader";
import { DataLeaksToolbar } from "../../components/ThreatIntelligenceComponents/Components/DataLeaksToolBar";
import { DataLeaksTable } from "../../components/ThreatIntelligenceComponents/Components/DataLeaksTable";
import { LeakDetailsDrawer } from "../../components/ThreatIntelligenceComponents/Components/LeakDetailsDrawer";
import { FilterDrawer } from "../../components/ThreatIntelligenceComponents/Components/FilterDrawer";
import Navbar from "../../../../../core/components/Navbar";
import { VITE_REACT_URL } from "../../../../../../config";

export default function ThreatIntelligence() {
  const [leaks, setLeaks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [userType, setUserType] = useState("EMPLOYEE");
  const [selectedLeak, setSelectedLeak] = useState(null);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
  const [filters, setFilters] = useState({});
  const [selectedIds, setSelectedIds] = useState([]);

  const itemsPerPage = 10;
  const BASE_URL = VITE_REACT_URL;

  const fetchLeaks = async (
    pageNum = 1,
    searchQuery = "",
    selectedType = userType,
    appliedFilters = filters
  ) => {
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}breachfence/api/v1/data-leaks/getleaks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          page: pageNum,
          items_per_page: itemsPerPage,
          user_type: selectedType,
          search: searchQuery,
          filters: appliedFilters,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setLeaks(result.data.results || []);
        setTotal(result.data.total || 0);
        setPage(result.data.page || 1);
      } else {
        setLeaks([]);
      }
    } catch (error) {
      console.error("Failed to fetch leaks:", error);
      setLeaks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaks(page, search, userType, filters);
  }, [page, search, userType, filters]);

  const handleExportSelected = async () => {
    if (selectedIds.length === 0) return;
    try {
      const response = await fetch(`${BASE_URL}breachfence/api/v1/data-leaks/get-export-data`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selectedIds }),
      });

      if (!response.ok) throw new Error("Export failed");
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "selected-leaks.xlsx";
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Export failed:", error);
      alert("Failed to export selected leaks");
    }
  };

  const toggleSelectAll = (checked) => {
    if (checked) {
      const allIds = leaks.map((l) => l.id);
      setSelectedIds(allIds);
    } else {
      setSelectedIds([]);
    }
  };

  // Handle filter reset when switching tabs
  const handleFilterReset = () => {
    setFilters({});
    setPage(1);
  };

  // Calculate active filter count
  const activeFilterCount = Object.keys(filters).filter((key) => {
    const value = filters[key];
    if (key === "date" && value) {
      return true;
    }
    return Array.isArray(value) && value.length > 0;
  }).length;

  return (
    <div className="min-h-[80vh] bg-gray-50">
      {/* <Navbar /> */}
      <div className="p-6 bg-[#fafbfc]">
        <div className="mx-auto bg-white rounded-xl shadow-sm px-6 border border-gray-100">
          <DataLeaksHeader
            page={page}
            total={total}
            itemsPerPage={itemsPerPage}
            onPageChange={setPage}
            onRefresh={() => {
              setPage(1);
              fetchLeaks(1, search, userType, filters);
            }}
            onFilterClick={() => setFilterDrawerOpen(true)}
            search={search}
            onSearchChange={setSearch}
            onExportSelected={handleExportSelected}
            selectedCount={selectedIds.length}
            allSelected={
              selectedIds.length === leaks.length && leaks.length > 0
            }
            onToggleSelectAll={toggleSelectAll}
            activeFilterCount={activeFilterCount}
          />

          <DataLeaksToolbar
            activeType={userType}
            onTypeChange={setUserType}
            onFilterReset={handleFilterReset}
          />

          <DataLeaksTable
            leaks={leaks}
            loading={loading}
            onSelectLeak={(leak) => setSelectedLeak(leak)}
            selectedIds={selectedIds}
            setSelectedIds={setSelectedIds}
          />

          {selectedLeak && (
            <LeakDetailsDrawer
              leak={selectedLeak}
              onClose={() => setSelectedLeak(null)}
            />
          )}

          <FilterDrawer
            isOpen={filterDrawerOpen}
            onClose={() => setFilterDrawerOpen(false)}
            onApply={(selectedFilters) => {
              setFilters(selectedFilters);
              setFilterDrawerOpen(false);
            }}
          />
        </div>
      </div>
    </div>
  );
}
