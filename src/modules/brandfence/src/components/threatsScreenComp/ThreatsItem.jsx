import Indicator from "../../components/indicator/indicator";
import Bookmark from "../../components/bookmark/bookmark";

export default function ThreatsItem({ level, date, description, icon }) {
  const getBorderColor = () => {
    switch (level?.toLowerCase()) {
      case "high": return "border-l-4 border-red-500";
      case "medium": return "border-l-4 border-yellow-500";
      case "low": return "border-l-4 border-green-500";
      default: return "border-l-4 border-gray-500";
    }
  };

  return (
    <div className={`bg-[#FFFFFF] rounded-md hover:shadow-md p-3 flex gap-3 items-start hover:bg-[#D8D3E4] cursor-pointer ${getBorderColor()}`}>
      <input
        type="checkbox"
        className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-[#65558F] checked:bg-[#65558F] checked:border-[#65558F]"
      />
      <div className="w-full flex flex-col gap-2">
        <div className="flex items-center justify-between w-full">
          <div className="flex gap-3">
            <Indicator level={level} />
            <div className="flex gap-2 items-center">
              <span>{date || "20 December 2023"}</span>
              <span className="bg-[#65558F] rounded-full w-2 h-2" />
              <span>{date ? date.split(" ")[3] : "12:54 PM"}</span>
              <img src={icon} alt="threat-icon" className="w-5 h-5 ml-2" />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Bookmark isBookmarked />
            <svg className="w-5 h-5 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01" />
            </svg>
          </div>
        </div>
        <p><span className="font-bold">{level}</span> {description}</p>
      </div>
    </div>
  );
}
