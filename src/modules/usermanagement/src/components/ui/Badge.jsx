export default function Badge({ value, tone, className = "" }) {
  const isActive = Boolean(value);

  const label = isActive ? "Active" : "Inactive";

  const tones = {
    success: "text-green-600",
    muted: "text-gray-600",
    warning: "text-amber-600",
  };

  const dot = {
    success: "bg-green-500",
    muted: "bg-gray-300",
    warning: "bg-amber-400",
  };

  const appliedTone = tone || (isActive ? "success" : "muted");

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <span
        className={`w-2.5 h-2.5 rounded-full ${dot[appliedTone]} inline-block`}
      />
      <span className={`text-sm ${tones[appliedTone]}`}>{label}</span>
    </div>
  );
}
