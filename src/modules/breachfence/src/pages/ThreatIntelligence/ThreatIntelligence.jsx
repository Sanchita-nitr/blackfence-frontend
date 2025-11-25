import React, { useEffect, useState } from "react";
import { DataLeaksHeader } from "../../components/ThreatIntelligenceComponents/Components/DataLeaksHeader";
import { DataLeaksToolbar } from "../../components/ThreatIntelligenceComponents/Components/DataLeaksToolBar";
import { DataLeaksTable } from "../../components/ThreatIntelligenceComponents/Components/DataLeaksTable";
import { LeakDetailsDrawer } from "../../components/ThreatIntelligenceComponents/Components/LeakDetailsDrawer";
import { FilterDrawer } from "../../components/ThreatIntelligenceComponents/Components/FilterDrawer";
import Navbar from "../../../../../core/components/Navbar";
import { useDispatch } from "react-redux";
import { leaksApi } from "../../../../../Store/Breachfence/BreachThreatsSlice";
import { threatsExportApi } from "../../../../../Store/Breachfence/BreachThreatsSlice";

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
  const dispatch = useDispatch();

  const itemsPerPage = 10;

  const fetchLeaks = async (
    pageNum = 1,
    searchQuery = "",
    selectedType = userType,
    appliedFilters = filters
  ) => {
    setLoading(true);
    try {
      const res = await dispatch(
        leaksApi({
          page: pageNum,
          items_per_page: itemsPerPage,
          user_type: selectedType,
          search: searchQuery,
          filters: appliedFilters,
        })
      ).unwrap();

      const data = res?.data ?? res;

      if (data?.success) {
        setLeaks(data.data?.results || []);
        setTotal(data.data?.total || 0);
        setPage(data.data?.page || 1);
      } else {
        setLeaks([]);
      }
    } catch (e) {
      console.error("Failed to fetch leaks:", e);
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
      const res = await dispatch(
        threatsExportApi({ ids: selectedIds })
      ).unwrap();

      // Axios response or raw:
      const payload = res?.data ?? res; // { data: 'PK...', status: 200 }

      const fileString = payload?.data; // <-- this long "PK..." string
      if (!fileString) {
        throw new Error("No file data received");
      }

      // Convert binary string → Uint8Array
      const byteArray = new Uint8Array(fileString.length);
      for (let i = 0; i < fileString.length; i++) {
        byteArray[i] = fileString.charCodeAt(i) & 0xff;
      }

      const blob = new Blob([byteArray], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const fileName = "selected-leaks.xlsx";

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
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
