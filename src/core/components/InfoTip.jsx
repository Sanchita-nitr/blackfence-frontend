import { useState } from "react";
import InfoBadge from "../../assets/info.svg";

const InfoTooltip = ({
  text = "Quick view of your organisation's most urgent and critical data leaks.",
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="relative inline-block">
      <div
        className="w-[3.5vh] h-[3.5vh] flex items-center justify-center cursor-pointer transition-colors"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        <img src={InfoBadge} alt="" className="bg-white"/>
      </div>

      {showTooltip && (
        <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 z-50 w-60">
          <div className="relative bg-[#3E3E3E] text-white text-[13px] font-inter rounded-[8px] px-3 py-2 shadow-lg leading-snug max-w-sm whitespace-normal text-left">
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
