import { IoSearchOutline } from "react-icons/io5";
export default function SearchInput({
  value = "",
  onChange = () => {},
  placeholder = "Search...",
  className = "",
}) {
  return (
    <div
      className={`flex items-center bg-[#F5F5F5] border border-[#F5F5F5] rounded-lg px-3 h-10 ${className}`}
    >
      <IoSearchOutline className="w-4 h-4 text-[#6B6B6B] mr-2" />
      <input
        className="flex-1 text-base text-[#6B6B6B] outline-none bg-[#F5F5F5]"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}
