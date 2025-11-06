import React from "react";

type SearchboxProps = {
  value: string;
  onChangeValue: (value: string) => void;
  /** Provide a handler that accepts the current text value */
  onSubmit?: (value: string) => void;
  placeholder?: string;
};

export default function Searchbox({
  value,
  onChangeValue,
  onSubmit,
  placeholder = "Search by Threats name, platform",
}: SearchboxProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      // call only if provided; signature requires 1 arg
      onSubmit?.(value);
    }
  };

  return (
    <label className="border border-[#566de154] rounded-full p-3 flex gap-2 items-center bg-white">
      <img
        src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAxOCAxOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTguMjUgMTQuMjVDMTEuNTYzNyAxNC4yNSAxNC4yNSAxMS41NjM3IDE0LjI1IDguMjVDMTQuMjUgNC45MzYyOSAxMS41NjM3IDIuMjUgOC4yNSAyLjI1QzQuOTM2MjkgMi4yNSAyLjI1IDQuOTM2MjkgMi4yNSA4LjI1QzIuMjUgMTEuNTYzNyA0LjkzNjI5IDE0LjI1IDguMjUgMTQuMjVaIiBzdHJva2U9IiM1NTU1NTUiIHN0cm9rZS13aWR0aD0iMC43NSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CjxwYXRoIGQ9Ik0xNS43NDk4IDE1Ljc0OThMMTIuNDg3MyAxMi40ODczIiBzdHJva2U9IiM1NTU1NTUiIHN0cm9rZS13aWR0aD0iMC43NSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo="
        alt="search"
      />

      <input
        type="text"
        value={value}
        onChange={(e) => onChangeValue(e.target.value)}
        onKeyDown={handleKeyDown}
        className="border-none bg-transparent w-[36.5rem] outline-none"
        placeholder={placeholder}
      />

      {value.length > 0 && (
        <button
          type="button"
          onClick={() => onChangeValue("")}
          className="text-xs px-2 py-1 rounded bg-gray-100 hover:bg-gray-200"
        >
          Clear
        </button>
      )}
    </label>
  );
}
