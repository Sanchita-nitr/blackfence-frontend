import React, { useEffect, useState } from "react";
import { DataLeaksHeader } from "../../components/ThreatIntelligenceComponents/Components/DataLeaksHeader";
import { DataLeaksToolbar } from "../../components/ThreatIntelligenceComponents/Components/DataLeaksToolBar";
import { DataLeaksTable } from "../../components/ThreatIntelligenceComponents/Components/DataLeaksTable";
import Navbar from "../../components/Navbar";
import { LeakDetailsDrawer } from "../../components/ThreatIntelligenceComponents/Components/LeakDetailsDrawer";
import { FilterDrawer } from "../../components/ThreatIntelligenceComponents/Components/FilterDrawer";

const staticData = [
  {
    id: "68f13d9d4850313d9eeebba3",
    user_type: "EMPLOYEE",
    leak_type: "MALWARE_LOG",
    entityValue: "brd",
    emails: ["feb"],
    status: "ACTIVE",
    severity: "CRITICAL",
    source: "malware_log",
    created: "2025-10-16T18:46:53.843000",
    leak_name: "Malware Log364",
    total_records: 1,
  },
];

export default function ThreatIntelligence() {
  const [leaks, setLeaks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const itemsPerPage = 10;
  const [selectedLeak, setSelectedLeak] = useState(null);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  const fetchLeaks = async (pageNum = 1) => {
    setLoading(true);
    try {
      const response = await fetch(
        "http://blackfence.test.saptanglabs.com/api/v1/data-leaks/getleaks",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            page: pageNum,
            items_per_page: itemsPerPage,
            user_type: "EMPLOYEE",
          }),
        }
      );

      const result = await response.json();

      if (result.success) {
        setLeaks(result.data.results || []);
        setTotal(result.data.total || 0);
        setPage(result.data.page || 1);
      }
    } catch (error) {
      setLeaks(staticData);
      console.error("Failed to fetch leaks:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaks(page);
  }, [page]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
    <div className="p-6 bg-[#fafbfc]">
      <div className="mx-auto bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        {/* Header with Filter Button */}
        <DataLeaksHeader
          page={page}
          total={total}
          itemsPerPage={itemsPerPage}
          onPageChange={setPage}
          onRefresh={() => fetchLeaks(page)}
          onFilterClick={() => setFilterDrawerOpen(true)}
        />

        <DataLeaksToolbar />

        <DataLeaksTable
          leaks={leaks}
          loading={loading}
          onSelectLeak={(leak) => setSelectedLeak(leak)}
        />

        {/* Leak Details Drawer */}
        {selectedLeak && (
          <LeakDetailsDrawer
            leak={selectedLeak}
            onClose={() => setSelectedLeak(null)}
          />
        )}

        {/* Filter Drawer */}
        <FilterDrawer
          isOpen={filterDrawerOpen}
          onClose={() => setFilterDrawerOpen(false)}
        />
      </div>
    </div>
    </div>
  );
}
