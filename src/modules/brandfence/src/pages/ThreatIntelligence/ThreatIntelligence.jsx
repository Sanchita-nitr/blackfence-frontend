import { useEffect, useMemo, useState } from "react";
import Searchbox from "../../components/inputs/searchbox/searchbox";
import jsonData from "../../components/advertiser.json";
import LeftPanel from "../../components/threatsScreenComp/LeftPanel";
import RightPanel from "../../components/threatsScreenComp/threatRightPanel/RightPanel";
import FilterModal from "../../components/threatsScreenComp/FilterModal";

import youtubeIcon from "../../assets/Logo.png";
import facebookIcon from "../../assets/Logo.png";
import instagramIcon from "../../assets/Logo.png";

export default function ThreatIntelligenceLayout() {
  // ------- SERVER-LIKE STATE -------
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [filters, setFilters] = useState({
    date: { detection_start: "", detection_end: "" },
    severity: [],
    status: [],
    type: [],
    platform: [],
  });

  // ------- UI STATE -------
  const [showDetails, setShowDetails] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState(new Set());
  const [selectedProfile, setSelectedProfile] = useState(jsonData.data[0]?.advertiser || "");
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [selectedThreatId, setSelectedThreatId] = useState(null);

  // icons are constant → memo for reference stability only
  const icons = useMemo(() => [youtubeIcon, facebookIcon, instagramIcon], []);

  const selectedProfileData = useMemo(() => {
    return (
      jsonData.data.find((item) => item.advertiser === selectedProfile) ??
      jsonData.data[0]
    );
  }, [selectedProfile]);

  const selectedProfileIndex = useMemo(() => {
    return jsonData.data.findIndex((g) => g.advertiser === selectedProfile);
  }, [selectedProfile]);

  // ------- DEBOUNCE SEARCH -------
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  // ------- HANDLERS -------
  const toggleLeftPanel = () => {
    setShowDetails((prev) => !prev);
    setCurrentPage(1);
  };

  const toggleGroup = (advertiser) => {
    setExpandedGroups((prev) => {
      const copy = new Set(prev);
      copy.has(advertiser) ? copy.delete(advertiser) : copy.add(advertiser);
      return copy;
    });

    setSelectedProfile(advertiser);
  };

  const handleFirstThreatLoad = (firstId) => {
    if (!selectedThreatId && firstId) {
      setSelectedThreatId(firstId);
    }
  };

  const handleDateApply = ({ start, end }) => {
    setFilters((prev) => ({
      ...prev,
      date: {
        detection_start: start || "",
        detection_end: end || "",
      },
    }));
    setCurrentPage(1);
  };

  const handleSearchInput = (val) => {
    setSearch(val);
    setCurrentPage(1);
  };

  const handleSearchSubmit = (val) => {
    setSearch(val);
    setCurrentPage(1);
  };

  return (
    <div className="w-full bg-[#F5F5F5] font-inter flex py-4 px-6 fixed">
      <div className="w-[60%]">
        <div className="px-4 flex justify-between items-center w-full">
          <span className="font-bold text-xl">Threats Details</span>
          <Searchbox
            value={search}
            onChangeValue={handleSearchInput}
            onSubmit={handleSearchSubmit}
          />
        </div>

        {/* Main Layout */}
        <div className="w-full">
          <LeftPanel
            showDetails={showDetails}
            currentPage={currentPage}
            itemsPerPage={itemsPerPage}
            setCurrentPage={setCurrentPage}
            jsonData={jsonData}
            expandedGroups={expandedGroups}
            toggleGroup={toggleGroup}
            icons={icons}
            search={debouncedSearch}
            filters={filters}
            onOpenFilters={() => setIsFilterModalOpen(true)}
            onItemsLoaded={handleFirstThreatLoad}
            onItemClick={setSelectedThreatId}
            selectedThreatId={selectedThreatId}
            onApplyDateRange={handleDateApply}
          />


        </div>

      </div>
      <div className="w-[40%]">
        <RightPanel
          selectedThreatId={selectedThreatId}
        />
      </div>
      <FilterModal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        initialSelected={filters}
        onApply={(selectedFilters) => {
          setFilters((prev) => ({ ...prev, ...selectedFilters }));
          setCurrentPage(1);
        }}
      />



    </div>


  );
}

