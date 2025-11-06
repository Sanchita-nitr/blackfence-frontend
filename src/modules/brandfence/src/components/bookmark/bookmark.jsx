import React from "react";
import bookMarkIcon from "../../assets/bookmark.svg?url";
import bookMarkSolidIcon from "../../assets/bookmarkSolid.svg?url";

export default function Bookmark({
  isBookmarked,
  onToggle,
  size = 18,
  className = "",
  label,
  disabled = false,
}) {
  const title = label ?? (isBookmarked ? "Remove bookmark" : "Add bookmark");

  return (
    <button
      type="button"
      aria-pressed={isBookmarked}
      title={title}
      disabled={disabled}
      onClick={(e) => {
        e.stopPropagation();
        onToggle?.(!isBookmarked);
      }}
      className={`inline-flex items-center justify-center p-0.5 rounded hover:bg-gray-100 disabled:opacity-50 ${className}`}
    >
      <img
        src={isBookmarked ? bookMarkSolidIcon : bookMarkIcon}
        alt=""
        // style={{ height: size, width: "auto" }}
      />
    </button>
  );
}
