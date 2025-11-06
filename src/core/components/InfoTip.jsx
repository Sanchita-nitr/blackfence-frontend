import { useState } from "react";

const InfoTooltip = ({
  text = "Quick view of your organisation's most urgent and critical data leaks.",
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="relative inline-block">
      {/* Info Icon */}
      <div
        className="w-5 h-5 bg-[#1E64C8] rounded-full flex items-center justify-center cursor-pointer hover:bg-blue-700 transition-colors"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        <span className="text-white text-xs regular">i</span>
      </div>

      {/* Tooltip Box */}
      {showTooltip && (
        <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 z-50 w-60">
          <div className="relative bg-[#3E3E3E] text-white text-[13px] font-inter rounded-[8px] px-3 py-2 shadow-lg leading-snug max-w-sm whitespace-normal text-left">
            {/* Centered Pointer */}
            <div
              className="absolute -top-2 left-1/2 -translate-x-1/2 
              w-0 h-0 
              border-l-[6px] border-r-[6px] border-b-[6px]
              border-l-transparent border-r-transparent border-b-[#3E3E3E] font-inter"
            ></div>
            {text}
          </div>
        </div>
      )}
    </div>
  );
};

export default InfoTooltip;
