import React, { useState } from "react";
import { Search, Calendar } from "lucide-react";

const severityOptions = ["Critical", "High", "Medium", "Low"];
const statusOptions = ["Active", "Pending", "Watchlist", "Resolved"];
const sourceOptions = [
  "Third-party database",
  "Combolist",
  "Web Malware Logs",
  "Android Malware Logs",
];
const vendorOptions = [
  "Vendor 1",
  "Vendor 2",
  "Vendor 3",
  "Vendor 4",
  "Vendor 5",
  "Vendor 6",
  "Vendor 7",
  "Vendor 8",
];
const domainOptions = [
  "Domain 1",
  "Domain 2",
  "Domain 3",
  "Domain 4",
  "Domain 5",
  "Domain 6",
  "Domain 7",
  "Domain 8",
];
const threatOptions = [
  "Redline",
  "Raccoon",
  "Azorult",
  "Vidar",
  "Agent Tesla",
  "Emotet",
  "Formbook",
  "LokiBot",
  "NanoCore",
  "Qakbot",
  "Remcos",
  "Conti",
];
const urlOptions = [
  "https://Phishing.domain.login-starkenterprises.com",
  "https://amazon.domainlogin-passwordstealer-fakecontent.com",
  "https://instagram.domainlogin-placeholdertext-affectedurl.com",
];
const appOptions = [
  "App Name 1",
  "App Name 2",
  "App Name 3",
  "App Name 4",
  "App Name 5",
  "App Name 6",
  "App Name 7",
  "App Name 8",
  "App Name 9",
];

// --- CheckboxGroup component (FIXED STYLING AND ALIGNMENT) ---
const CheckboxGroup = ({
  title,
  options,
  isSearchable,
  defaultChecked = [],
  onSelectAll,
  onReset,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const filteredOptions = options.filter((option) =>
    option.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const [checkedItems, setCheckedItems] = useState(new Set(defaultChecked));

  const handleSelectAll = () => {
    const all = new Set(options);
    setCheckedItems(all);
    if (onSelectAll) onSelectAll(options);
  };

  const handleReset = () => {
    setCheckedItems(new Set());
    if (onReset) onReset();
  };

  const handleCheckboxChange = (option) => {
    setCheckedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(option)) newSet.delete(option);
      else newSet.add(option);
      return newSet;
    });
  };

  // Determine grid columns based on if it's searchable and the general layout
  const gridCols = isSearchable
    ? "grid-cols-1"
    : title === "Severity" || title === "Status"
    ? "grid-cols-4"
    : "grid-cols-2";

  return (
    <div className="mb-6">
      {" "}
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <div className="flex space-x-2 text-sm">
          {onReset && (
            <button
              onClick={handleReset}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Reset
            </button>
          )}
          <button
            onClick={handleSelectAll}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            Select all
          </button>
        </div>
      </div>
      {isSearchable && (
        <div className="relative mb-3">
          {" "}
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 bg-gray-50 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      )}
      <div
        className={`grid ${gridCols} gap-x-4 gap-y-3 ${
          options.length > 8 ? "max-h-60 overflow-y-auto pr-2" : ""
        }`}
      >
        {filteredOptions.map((option) => (
          <label
            key={option}
            className="flex items-center text-sm cursor-pointer"
          >
            <input
              type="checkbox"
              checked={checkedItems.has(option)}
              onChange={() => handleCheckboxChange(option)}
              className="form-checkbox h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
            />
            <span
              className={`ml-2 text-gray-700 ${
                isSearchable ? "truncate max-w-[calc(100%-2rem)]" : ""
              }`}
            >
              {option}
            </span>
          </label>
        ))}
        {filteredOptions.length === 0 && (
          <p className="text-gray-500 text-sm col-span-4">No results found.</p>
        )}
      </div>
    </div>
  );
};

// --- DateRangePicker component (FIXED STYLING) ---
const DateRangePicker = () => {
  const DateInput = ({ label, value }) => (
    <div className="flex items-center space-x-2 border border-gray-200 rounded-lg p-2 text-sm w-1/2">
      <Calendar className="w-4 h-4 text-gray-500 flex-shrink-0" />
      <span className="text-gray-500">{label}</span>
      <input
        type="text"
        value={value}
        readOnly
        className="bg-white text-gray-800 font-medium w-full focus:outline-none ml-1"
      />
    </div>
  );

  return (
    <div className="mb-6 pt-2">
      {" "}
      <h3 className="text-lg font-semibold text-gray-800 mb-3">Date</h3>
      <div className="flex space-x-4">
        <DateInput label="Start" value="Wed, 23 Sept 2025" />
        <DateInput label="End" value="Thurs, 24 Sept 2025" />
      </div>
    </div>
  );
};

// --- FilterDrawer component (FIXED DRAWER STYLING AND FOOTER) ---
export function FilterDrawer({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex justify-end">
      <div className="w-[606px] h-full bg-white shadow-2xl transform translate-x-0 flex flex-col animate-slide-in">
        {/* Main Content Area */}
        <div className="p-6 flex-grow overflow-y-auto">
          <DateRangePicker />
          <CheckboxGroup title="Severity" options={severityOptions} />
          <CheckboxGroup title="Status" options={statusOptions} />
          <CheckboxGroup title="Source" options={sourceOptions} />
          <CheckboxGroup
            title="Vendor Name"
            options={vendorOptions}
            isSearchable
            onReset={() => console.log("Reset Vendors")}
            defaultChecked={["Vendor 1"]}
          />
          <CheckboxGroup
            title="Affected Domains"
            options={domainOptions}
            isSearchable
            onReset={() => console.log("Reset Domains")}
          />
          {/* Grouped the remaining items that are not visible in the screenshot, but maintaining the fixed design */}
          <CheckboxGroup title="Threat Name" options={threatOptions} />
          <CheckboxGroup
            title="Affected URL's"
            options={urlOptions}
            isSearchable
          />
          <CheckboxGroup
            title="Affected Android Apps"
            options={appOptions}
            isSearchable
          />
        </div>

        <div className="sticky bottom-0 p-4 border-t border-gray-200 flex justify-between bg-white">
          <div className="flex space-x-3">
            <button
              onClick={() => console.log("Global Reset")}
              className="px-4 py-2 text-blue-600 hover:text-blue-700 font-medium rounded-lg"
            >
              Reset
            </button>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-blue-600 hover:text-blue-700 font-medium rounded-lg"
            >
              Cancel
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700">
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
