import aiIcon from "../../../assets/threadIntelligence/AI.svg";

export default function Tabs({ active, onChange }) {
  return (
    <div className="mt-4 flex gap-3 text-sm">
      <button
        onClick={() => onChange("details")}
        className={`px-3 py-1.5 ${
          active === "details"
            ? "border-b-2 border-[#1E64C8] text-[#1E64C8]"
            : "text-[#444]"
        }`}
      >
        Details
      </button>

      <button
        onClick={() => onChange("ai")}
        className={`px-3 py-1.5 flex items-center gap-1 ${
          active === "ai"
            ? "border-b-2 border-[#1E64C8] text-[#1E64C8]"
            : "text-[#444]"
        }`}
      >
        <img src={aiIcon} className="w-4 h-4" />
        AI Recommendation
      </button>
    </div>
  );
}
