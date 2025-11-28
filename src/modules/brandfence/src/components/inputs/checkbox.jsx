export default function InputCheckbox({ size = 20, className = "" }) {
  return (
    <div
      className={`relative flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <input
        type="checkbox"
        className="peer appearance-none cursor-pointer border border-[#282828] 
                   rounded-sm checked:bg-[#0E4DA6] checked:border-none"
        style={{ width: size - 2, height: size - 2 }}
      />

      <span
        className="pointer-events-none absolute text-white text-[12px]
                   opacity-0 peer-checked:opacity-100"
      >
        ✓
      </span>
    </div>
  );
}
