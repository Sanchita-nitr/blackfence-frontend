import React, { useState, useEffect } from "react";
import { Search, Calendar, ArrowLeft } from "lucide-react";

// Mock config for demo
const VITE_REACT_URL = "https://api.example.com/";

const CheckboxGroup = ({
  title,
  options = [],
  selected,
  onChange,
  isSearchable,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [expanded, setExpanded] = useState(false);
  const filtered = options.filter((o) =>
    o.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const visibleOptions = expanded ? filtered : filtered.slice(0, 5);
  const allSelected = selected.length === options.length && options.length > 0;

  const toggleOption = (option) => {
    if (selected.includes(option)) {
      onChange(selected.filter((o) => o !== option));
    } else {
      onChange([...selected, option]);
    }
  };

  const handleSelectAll = () => {
    if (allSelected) onChange([]);
    else onChange(options);
  };

  return (
    <div className="mb-6 border border-[#FFFFFF] bg-[#FFFFFF] p-4 rounded-lg">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-md font-semibold text-gray-800">{title}</h3>
        <div className="flex items-center gap-3">
          {options.length > 0 && (
            <button
              onClick={handleSelectAll}
              className="text-sm text-[#0E4DA6] px-2 py-1 rounded-md bg-[#ECF4FF]"
            >
              {allSelected ? "Deselect All" : "Select All"}
            </button>
          )}
          <button
            onClick={() => onChange([])}
            className="text-sm text-[#0E4DA6] px-2 py-1 rounded-md bg-[#ECF4FF]"
          >
            Reset
          </button>
        </div>
      </div>

      {isSearchable && (
        <div className="relative mb-2">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search"
            className="w-full pl-9 pr-3 py-2 rounded-lg text-sm bg-[#F5F5F5]"
          />
        </div>
      )}

      {visibleOptions.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-x-3 gap-y-2">
            {visibleOptions.map((opt) => (
              <label key={opt} className="flex items-center text-sm">
                <input
                  type="checkbox"
                  checked={selected.includes(opt)}
                  onChange={() => toggleOption(opt)}
                  className="h-4 w-4 text-blue-600"
                />
                <span className="ml-2 text-gray-700 truncate">{opt}</span>
              </label>
            ))}
          </div>

          {filtered.length > 5 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="mt-2 text-blue-600 text-sm font-medium hover:underline"
            >
              {expanded ? "Show Less" : `Show All (${filtered.length})`}
            </button>
          )}
        </>
      ) : (
        <p className="text-gray-400 text-sm italic">No options available</p>
      )}
    </div>
  );
};

const DateRangePicker = ({
  startDate,
  endDate,
  onStartChange,
  onEndChange,
  max: today,
}) => (
  <div className="mb-6 border border-[#FFFFFF] bg-[#FFFFFF] p-4 rounded-lg">
    <h3 className="text-md font-semibold text-[#000000] mb-2">Date</h3>
    <div className="flex gap-3">
      <div className="flex items-center border border-gray-200 rounded-lg px-2 py-1.5 w-1/2">
        <Calendar className="w-4 h-4 text-gray-500 mr-2" />
        <input
          type="date"
          value={startDate}
          max={today}
          onChange={(e) => onStartChange(e.target.value)}
          className="w-full text-sm outline-none"
        />
      </div>
      <div className="flex items-center border border-gray-200 rounded-lg px-2 py-1.5 w-1/2">
        <Calendar className="w-4 h-4 text-gray-500 mr-2" />
        <input
          type="date"
          value={endDate}
          max={today}
          onChange={(e) => onEndChange(e.target.value)}
          className="w-full text-sm outline-none"
        />
      </div>
    </div>
  </div>
);

export function FilterDrawer({ isOpen, onClose, onApply }) {
  const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState({
    severity: [],
    status: [],
    source: [],
    vendor_name: [],
    affected_domains: [],
    malware_family: [],
    affected_urls: [],
    affected_android_apps: [],
  });
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const today = new Date().toISOString().split("T")[0];

  const BASE_URL = VITE_REACT_URL;

  const fetchFilters = async (selectedFilters = {}) => {
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}v1/data-leaks/get-leak-filters`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          filters: selectedFilters,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        const d = json.data;
        setFilters({
          severity: d.severity || [],
          status: d.status || [],
          source: d.source || [],
          vendor_name: d.vendor_name || [],
          affected_domains: d.affected_domains || [],
          malware_family: d.malware_family || [],
          affected_urls: d.affected_urls || [],
          affected_android_apps: d.affected_android_apps || [],
        });
      }
    } catch (err) {
      console.error("Error fetching filters:", err);
      // Set mock data for demo purposes when API fails
      setFilters({
        severity: ["Low", "Medium", "High", "Critical"],
        status: ["Active", "Resolved", "Pending", "Investigating"],
        source: ["Dark Web", "Public Forum", "Social Media", "Breach Database"],
        vendor_name: ["Vendor A", "Vendor B", "Vendor C", "Vendor D", "Vendor E"],
        affected_domains: ["example.com", "test.com", "demo.com", "sample.com"],
        malware_family: ["Trojan", "Ransomware", "Spyware", "Adware"],
        affected_urls: ["https://example.com/leak1", "https://test.com/leak2"],
        affected_android_apps: ["com.example.app1", "com.example.app2", "com.example.app3"],
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFilters();
  }, []);

  useEffect(() => {
    fetchFilters(selected);
  }, [selected]);

  if (!isOpen) return null;

  const updateField = (key, value) =>
    setSelected((p) => ({ ...p, [key]: value }));

  const handleApply = () => {
    const payload = {
      date:
        startDate || endDate
          ? { detection_start: startDate, detection_end: endDate }
          : null,

      severity: selected.severity.map((v) => v.toUpperCase()),
      status: selected.status.map((v) => v.toUpperCase()),
      source: selected.source.map((v) => v.toUpperCase()),
      vendor_name: selected.vendor_name.map((v) => v.toUpperCase()),
      affected_domains: selected.affected_domains.map((v) => v.toUpperCase()),
      malware_family: selected.malware_family.map((v) => v.toUpperCase()),
      affected_urls: selected.affected_urls.map((v) => v.toUpperCase()),
      affected_android_apps: selected.affected_android_apps.map((v) =>
        v.toUpperCase()
      ),
    };

    const cleaned = Object.fromEntries(
      Object.entries(payload).filter(
        ([, val]) => val !== null && (!Array.isArray(val) || val.length > 0)
      )
    );

    onApply(cleaned);
    onClose(); // Close drawer after applying
  };

  const handleReset = () => {
    setSelected({
      severity: [],
      status: [],
      source: [],
      vendor_name: [],
      affected_domains: [],
      malware_family: [],
      affected_urls: [],
      affected_android_apps: [],
    });
    setStartDate("");
    setEndDate("");
    
    // Apply empty filters to reset the count
    onApply({});
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex justify-end">
      <div className="w-[600px] h-full bg-[#F9FAFB] shadow-xl flex flex-col">
        {/* Header with Back Button */}
        <div className="p-6 border-b bg-white flex items-center gap-3">
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close filter"
          >
            <ArrowLeft className="w-5 h-5 text-gray-700" />
          </button>
          <h2 className="text-lg font-semibold text-gray-800">Filters</h2>
        </div>

        <div className="p-6 overflow-y-auto flex-grow">
          {loading && <p className="text-gray-500">Loading filters...</p>}

          {!loading && (
            <>
              <DateRangePicker
                startDate={startDate}
                endDate={endDate}
                onStartChange={setStartDate}
                onEndChange={setEndDate}
                max={today}
              />

              {Object.entries(filters).map(([key, values]) => (
                <CheckboxGroup
                  key={key}
                  title={key
                    .replace(/_/g, " ")
                    .replace(/\b\w/g, (c) => c.toUpperCase())}
                  options={values}
                  selected={selected[key]}
                  onChange={(v) => updateField(key, v)}
                  isSearchable={values.length > 5}
                />
              ))}
            </>
          )}
        </div>

        <div className="sticky bottom-0 bg-[#F9FAFB] border-t p-4 flex justify-between">
          <button onClick={handleReset} className="text-[#1E64C8] font-medium">
            Reset
          </button>
          <div className="space-x-3">
            <button onClick={handleClose} className="text-[#1E64C8] font-medium">
              Cancel
            </button>
            <button
              onClick={handleApply}
              className="px-4 py-2 bg-[#1E64C8] text-[#ECF4FF] rounded-md font-medium"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Demo wrapper
export default function App() {
  const [isOpen, setIsOpen] = useState(true);
  const [filterCount, setFilterCount] = useState(0);

  const handleApply = (filters) => {
    // Count active filters
    let count = 0;
    Object.entries(filters).forEach(([key, value]) => {
      if (key === 'date' && value) {
        count += 1;
      } else if (Array.isArray(value) && value.length > 0) {
        count += value.length;
      }
    });
    setFilterCount(count);
    console.log("Applied filters:", filters, "Count:", count);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Filter Drawer Demo</h1>
        <button
          onClick={() => setIsOpen(true)}
          className="px-4 py-2 bg-blue-600 text-white rounded-md relative"
        >
          Open Filters
          {filterCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">
              {filterCount}
            </span>
          )}
        </button>
      </div>

      <FilterDrawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onApply={handleApply}
      />
    </div>
  );
}