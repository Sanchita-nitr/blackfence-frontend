import React, { useEffect, useState } from "react";
import { DataLeaksHeader } from "../../components/ThreatIntelligenceComponents/Components/DataLeaksHeader";
import { DataLeaksToolbar } from "../../components/ThreatIntelligenceComponents/Components/DataLeaksToolBar";
import { DataLeaksTable } from "../../components/ThreatIntelligenceComponents/Components/DataLeaksTable";
// import Navbar from "../../components/Navbar";
import { LeakDetailsDrawer } from "../../components/ThreatIntelligenceComponents/Components/LeakDetailsDrawer";
import { FilterDrawer } from "../../components/ThreatIntelligenceComponents/Components/FilterDrawer";
import Navbar from "../../../../../core/components/Navbar";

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

  const itemsPerPage = 10;
  // const BASE_URL = import.meta.env.VITE_REACT_URL;
  const BASE_URL = "https://blackfence.test.saptanglabs.com/api/";

  const fetchLeaks = async (
    pageNum = 1,
    searchQuery = "",
    selectedType = userType,
    appliedFilters = filters
  ) => {
    setLoading(true);
    try {
      const response = await fetch(`${BASE_URL}v1/data-leaks/getleaks`, {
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

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="p-6 bg-[#fafbfc]">
        <div className="mx-auto bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <DataLeaksHeader
            page={page}
            total={total}
            itemsPerPage={itemsPerPage}
            onPageChange={setPage}
            onRefresh={() => fetchLeaks(page, search, userType, filters)}
            onFilterClick={() => setFilterDrawerOpen(true)}
            search={search}
            onSearchChange={setSearch}
          />

          <DataLeaksToolbar activeType={userType} onTypeChange={setUserType} />

          <DataLeaksTable
            leaks={leaks}
            loading={loading}
            onSelectLeak={(leak) => setSelectedLeak(leak)}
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
