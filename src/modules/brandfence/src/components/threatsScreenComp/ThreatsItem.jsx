import Indicator from "../../components/indicator/indicator";
import Bookmark from "../../components/bookmark/bookmark";

/**
 * Props:
 * - id? : string (optional, for identification)
 * - level: "high" | "medium" | "low"
 * - date: string (already formatted by LeftPanel)
 * - description: string
 * - icon: string (src)
 * - onClick: function (called when row clicked)
 * - isSelected: boolean (apply selected styles)
 */
export default function ThreatsItem({
  id,
  level,
  date,
  description,
  icon,
  onClick,
  isSelected = false,
}) {
  const getBorderColor = () => {
    switch (level?.toLowerCase()) {
      case "high":
        return "border-l-4 border-red-500";
      case "medium":
        return "border-l-4 border-yellow-500";
      case "low":
        return "border-l-4 border-green-500";
      default:
        return "border-l-4 border-gray-500";
    }
  };

  // selected styles - adjust to taste
  const selectedClass = isSelected
    ? "bg-[#E8EBFF] ring-2 ring-[#65558F33]" // subtle highlight
    : "";

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onClick && onClick(id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          onClick && onClick(id);
        }
      }}
      className={`bg-[#FFFFFF] rounded-md hover:shadow-md p-3 flex gap-3 items-start cursor-pointer ${getBorderColor()} ${selectedClass}`}
    >
      <input
        type="checkbox"
        onClick={(e) => e.stopPropagation()}
        className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-[#65558F] checked:bg-[#65558F] checked:border-[#65558F]"
        aria-label="Select threat"
      />

      <div className="w-full flex flex-col gap-2">
        <div className="flex items-center justify-between w-full">
          <div className="flex gap-3 items-center">
            <Indicator level={level} />

            <div className="flex gap-2 items-center">
              <span className="text-sm">{date || "20 December 2023"}</span>
              <span className="bg-[#65558F] rounded-full w-2 h-2" />
              <span className="text-sm">
                {/* time part if you want separate */}
              </span>
              {icon && (
                <img src={icon} alt="threat-icon" className="w-5 h-5 ml-2" />
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* stopPropagation so clicking bookmark doesn't select row */}
            <div onClick={(e) => e.stopPropagation()}>
              <Bookmark isBookmarked />
            </div>

            <svg
              className="w-5 h-5 cursor-pointer"
              onClick={(e) => e.stopPropagation()}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 5v.01M12 12v.01M12 19v.01"
              />
            </svg>
          </div>
        </div>

        <p className="text-sm">
          <span className="font-bold capitalize mr-1">{level}</span>
          <span>{description}</span>
        </p>
      </div>
    </div>
  );
}
