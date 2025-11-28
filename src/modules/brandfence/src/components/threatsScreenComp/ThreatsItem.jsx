import Indicator from "../../components/indicator/indicator";
import Bookmark from "../../components/bookmark/bookmark";
import MoreIcon from "../../assets/threadIntelligence/more.svg";
import InstagramIcon from "../../assets/threadIntelligence/instagram.svg";
import YoutubeIcon from "../../assets/threadIntelligence/youtube.svg";
import FacebookIcon from "../../assets/threadIntelligence/facebook.svg";
import ApplicationIcon from "../../assets/threadIntelligence/mobile-development.svg";

export default function ThreatsItem({
  id,
  level,
  date,
  threattype,
  description,
  allData,
  onClick,
  isSelected = false,
  isChecked = false,
  onCheckboxChange,
  onToggleBookmark,
  bookmarkDisabled = false,
}) {
  const source = allData?.raw?.source?.toLowerCase() || "";
  const entityValue = allData?.raw?.entityValue || "N/A";
  const isBookmarked = allData?.raw?.bookmarked ?? false;

  const borderColor =
    {
      high: "border-l-4 border-[#FCB5C3]",
      medium: "border-l-4 border-[#F5C710]",
      low: "border-l-4 border-[#7FE47E]",
      critical: "border-l-4 border-[#FF718B]",
    }[level?.toLowerCase()] || "border-l-4 border-gray-500";

  const platformIcon =
    {
      instagram: InstagramIcon,
      youtube: YoutubeIcon,
      facebook: FacebookIcon,
    }[source] || ApplicationIcon;

  const selectedClass = isSelected
    ? "bg-[#F8F9FC] shadow-md shadow-[#1E64C88F]"
    : "bg-[#EBEBEB]";

  return (
    <div className="flex items-start gap-6">
      <div
        className="flex items-center justify-center w-4 h-4 relative cursor-pointer shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          type="checkbox"
          checked={!!isChecked}
          onChange={(e) => {
            e.stopPropagation();
            onCheckboxChange?.(id);
          }}
          className="peer h-[0.85rem] w-[0.85rem] appearance-none border border-[#282828] rounded-sm 
               checked:bg-[#0E4DA6] checked:border-none cursor-pointer"
        />
        <span
          className="pointer-events-none absolute text-white text-[12px] 
               opacity-0 peer-checked:opacity-100"
        >
          ✓
        </span>
      </div>
      <div
        role="button"
        tabIndex={0}
        onClick={() => onClick?.(id)}
        onKeyDown={(e) => (["Enter", " "].includes(e.key) && onClick?.(id))}
        className={`w-full rounded-md hover:shadow-md hover:shadow-[#1E64C88F] text-sm text-[#5E5E5E] 
                p-4 cursor-pointer ${borderColor} ${selectedClass}`}
      >
        <div className="flex justify-between items-start">
          <span className="text-[16px]">
            <b>{threattype || "N/A"}</b> of {description || "N/A"} found on {entityValue}
          </span>

          <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
            <Bookmark
              isBookmarked={isBookmarked}
              disabled={bookmarkDisabled}
              onToggle={(next) => onToggleBookmark?.(id, next)}
              className="w-4 h-6"
              size={10}
            />
            <img src={MoreIcon} alt="options" className="h-3 w-3" />
          </div>
        </div>

        <div className="flex items-center gap-20 mt-2">
          <Indicator level={level} />
          <span>{date || "N/A"}</span>
          <img src={platformIcon} alt="platform" className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
}
