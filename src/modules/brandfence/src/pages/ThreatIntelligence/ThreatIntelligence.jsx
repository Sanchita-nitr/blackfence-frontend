import { useEffect, useMemo, useState } from "react";
import Searchbox from "../../components/inputs/searchbox/searchbox";
import jsonData from "../../components/advertiser.json";
import LeftPanel from "../../components/threatsScreenComp/LeftPanel";
import RightPanel from "../../components/threatsScreenComp/RightPanel";
import FilterModal from "../../components/threatsScreenComp/FilterModal";
import youtubeIcon from "../../assets/Logo.png";
import facebookIcon from "../../assets/Logo.png";
import instagramIcon from "../../assets/Logo.png";
import { VITE_REACT_URL } from "../../../../../../config";

export default function ThreatIntelligenceLayout() {
  // Server-driven state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [filters, setFilters] = useState({
    date: { detection_start: "", detection_end: "" },
    severity: [],
    status: [],
    type: [],
    platform: [],
  });

  // UI state
  const [showDetails, setShowDetails] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState(new Set());
  const [selectedProfile, setSelectedProfile] = useState(
    jsonData.data[0]?.advertiser || ""
  );
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  // icons
  const icons = useMemo(() => [youtubeIcon, facebookIcon, instagramIcon], []);

  // Right-panel helpers
  const selectedProfileData =
    jsonData.data.find((g) => g.advertiser === selectedProfile) ||
    jsonData.data[0];
  const selectedProfileIndex = jsonData.data.findIndex(
    (g) => g.advertiser === selectedProfile
  );

  // debounce search input (300ms)
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(t);
  }, [search]);

  const handleGroupThreatClick = () => {
    setShowDetails((prev) => !prev);
    setCurrentPage(1);
  };

  const toggleGroup = (advertiser) => {
    setExpandedGroups((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(advertiser)) newSet.delete(advertiser);
      else newSet.add(advertiser);
      return newSet;
    });
    setSelectedProfile(advertiser);
  };

  return (
    <div className="w-full min-h-screen bg-[#F6F9FF] font-work flex flex-col">
      <div className="flex flex-col gap-3 p-4 mt-2">
        <div className="flex justify-between h-10">
          {/* Controlled Searchbox: adjust if your Searchbox props differ */}
          <Searchbox
            value={search}
            onChange={(e) => {
              const val = e?.target?.value ?? e;
              setSearch(val);
              setCurrentPage(1);
            }}
          />
          <button
            className="bg-[#8b99dd14] border-[#566de154] border rounded-md py-1 px-2 text-base font-semibold"
            onClick={handleGroupThreatClick}
          >
            Group Threat
          </button>
        </div>

        <div
          className="flex flex-1 gap-4"
          style={{ height: "calc(100vh - 180px)" }}
        >
          <LeftPanel
            showDetails={showDetails}
            currentPage={currentPage}
            itemsPerPage={itemsPerPage}
            setCurrentPage={setCurrentPage}
            jsonData={jsonData}
            expandedGroups={expandedGroups}
            toggleGroup={toggleGroup}
            icons={icons}
            apiUrl={`${VITE_REACT_URL}brandfence/v1/threats-data/getthreats`}
            search={debouncedSearch}
            filters={filters}
            onOpenFilters={() => setIsFilterModalOpen(true)} // <-- open modal
          />

          <RightPanel
            showDetails={showDetails}
            selectedProfileData={selectedProfileData}
            selectedProfileIndex={selectedProfileIndex}
          />
        </div>
      </div>

      {/* Filter modal */}
      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        apiUrl={`${VITE_REACT_URL}brandfence/v1/threats-data/get-threats-filters`}
        initialSelected={filters}
        onApply={(selectedFilters) => {
          // selectedFilters contains keys returned by modal normalized to lowercase
          // Keep date unchanged (modal doesn't edit dates in this implementation)
          setFilters((prev) => ({ ...prev, ...selectedFilters }));
          setCurrentPage(1); // reset to first page after applying filters
        }}
      />
    </div>
  );
}
