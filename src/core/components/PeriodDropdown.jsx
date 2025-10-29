// PeriodDropdown.jsx (Updated - No Button component needed)
import { ChevronDown } from "lucide-react";
import { useRef, useEffect } from "react";

function PeriodDropdown({ 
  isOpen, 
  selectedPeriod, 
  options, 
  onToggle, 
  onSelect, 
  onClose 
}) {
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        onClose();
      }
    };
    
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="px-3 py-1.5 bg-white text-blue-700 border border-blue-500 rounded text-sm flex items-center gap-1.5 hover:bg-gray-50 transition-colors"
        onClick={onToggle}
      >
        <span className="text-sm font-normal">{selectedPeriod}</span>
        <ChevronDown 
          className={`w-3.5 h-3.5 text-blue-500 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`} 
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1 w-40 bg-white border border-gray-200 rounded shadow-lg z-10 py-2">
          {options.map((opt) => (
            <label
              key={opt.label}
              className="flex items-center px-3 py-2 hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <input
                type="checkbox"
                checked={selectedPeriod === opt.label}
                onChange={() => onSelect(opt.label)}
                className="w-4 h-4 mr-2 accent-blue-500 cursor-pointer"
              />
              <span className="text-sm text-gray-700">{opt.label}</span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

export default PeriodDropdown;