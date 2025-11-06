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
 * - isChecked: boolean (controlled checkbox)
 * - onCheckboxChange: function (toggle checkbox)
 */
export default function ThreatsItem({
  id,
  level,
  date,
  description,
  allData,
  icon,
  onClick,
  isSelected = false,
  isChecked = false,
  onCheckboxChange,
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
    ? "bg-[#F8F9FC] ring-1 ring-[#1E64C88F] "
    : "bg-[#EBEBEB]";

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
      <label className="flex items-center cursor-pointer relative">
        <input
          type="checkbox"
          checked={!!isChecked}
          onChange={(e) => {
            e.stopPropagation();
            onCheckboxChange && onCheckboxChange(id);
          }}
          onClick={(e) => e.stopPropagation()}
          className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-[#0E4DA6] checked:bg-[#0E4DA6] checked:border-[#0E4DA6]"
          aria-label="Select threat"
        />
        <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          ✓
        </span>
      </label>

      <div className="w-full flex flex-col gap-2">
        <div className="flex items-center justify-between w-full">
          <div className="flex gap-3 items-center">
            <div className="flex gap-2 items-center">
              <span className=" font-bold">{description || "N/A"}</span>
              <span>of</span>
              <span>{allData.raw.entityValue || "N/A"}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              onClick={(e) => {
                e.stopPropagation();
                // handle bookmark toggle if desired
              }}
            >
              {/* <Bookmark isBookmarked /> */}
              <Bookmark
                isBookmarked={allData?.raw?.bookmarked ?? false}
                onToggle={(next) => {
                  // send to parent
                  onToggleBookmark?.(id, next);
                }}
                size={18}
              />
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

        <p className="flex justify-between">
          <Indicator level={level} />
          <span className=" text-[#5E5E5E]">{date || "N/A"}</span>
        </p>
      </div>
    </div>
  );
}
