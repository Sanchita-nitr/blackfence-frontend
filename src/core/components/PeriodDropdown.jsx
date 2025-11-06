import { ChevronDown } from "lucide-react";
import { useRef, useEffect } from "react";

function PeriodDropdown({
  isOpen,
  selectedPeriod,
  onToggle,
  onSelect,
  onClose,
}) {
  const dropdownRef = useRef(null);

  // Period options defined within component
  const options = [
    { label: "Today", value: "today" },
    { label: "This Week", value: "this_week" },
    { label: "Last Week", value: "last_week" },
    { label: "This Month", value: "this_month" },
    { label: "Last Month", value: "last_month" },
    { label: "This Year", value: "this_year" },
    { label: "Last Year", value: "last_year" },
    { label: "Till Date", value: "till_date" },
  ];

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        onClose();
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  return (
    <div className="relative inline-block font-inter" ref={dropdownRef}>
      {/* Compact blue-bordered button */}
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-[95px] h-[30px] px-2 border border-[#2997FF] rounded-md bg-white text-[#2997FF] text-xs font-medium hover:bg-[#f5faff] transition"
      >
        <span className="truncate">{selectedPeriod}</span>
        <ChevronDown
          size={14}
          className={`transition-transform ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute right-0 mt-1 w-[92px] font-semibold bg-white text-[#191919] border border-gray-200 rounded-md shadow-md z-10 justify-center">
          {options.map((opt) => (
            <div
              key={opt.label}
              onClick={() => {
                onSelect(opt.label);
                onClose(); // auto-close on selection
              }}
              className={`px-2 py-1.5 text-[12px] cursor-pointer truncate ${
                selectedPeriod === opt.label
                  ? "bg-[#E6F0FF] text-[#033884]"
                  : "text-[#191919] hover:bg-gray-100"
              }`}
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PeriodDropdown;