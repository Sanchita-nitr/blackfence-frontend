import { useEffect, useRef, useState } from "react";

export default function DropDownMenu({
  onClose,
  anchor,
  items = [],
  align = "right",
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // Close when clicking outside (use pointerdown for reliability)
  useEffect(() => {
    function handlePointerDown(e) {
      if (!ref.current) return;
      if (!ref.current.contains(e.target)) {
        setOpen(false);
        onClose?.();
      }
    }

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setOpen(false);
        onClose?.();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  // Toggle handler for anchor — stop propagation so outside-listener won't immediately close it
  const handleAnchorClick = (e) => {
    e.stopPropagation();
    setOpen((s) => !s);
  };

  // Close helper used for internal close button & item clicks
  const close = () => {
    setOpen(false);
    onClose?.();
  };

  return (
    <div ref={ref} className={`relative inline-block ${className}`}>
      <div onClick={handleAnchorClick}>{anchor}</div>

      {open && (
        <div
          className={`absolute top-full mt-2 min-w-[200px] bg-white rounded-lg shadow-lg p-2 z-50 ${
            align === "right" ? "right-0" : "left-0"
          }`}
          // prevent accidental pointerdown on the menu from closing it via document listener
          onPointerDown={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-2 py-2">
            <div className="text-base text-[#585555] font-medium">Select</div>
            <button
              aria-label="Close"
              onClick={() => close()}
              className="p-2 rounded-md hover:bg-gray-100"
              type="button"
            >
              ✕
            </button>
          </div>

          <div className="">
            {items.map((it, idx) => (
              <button
                key={idx}
                className="w-full text-left px-3 py-2 hover:bg-gray-50 flex items-center gap-3 text-sm"
                onClick={() => {
                  it.onClick?.();
                  close();
                }}
                type="button"
              >
                {it.icon && (
                  <span className="w-4 h-4 text-gray-500">{it.icon}</span>
                )}
                <span>{it.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
