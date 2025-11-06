const indicatorColorMap: Record<string, string> = {
  high: "#FF7676",
  medium: "#FFD66C",
  critical: "#C25459",
  low: "#34D399",
};
export default function Indicator({ level }: { level: string }) {
  return (
    <div className="flex items-center gap-2 capitalize font-bold">
      <div
        className="w-2 h-2 rounded-full"
        style={{ background: `${indicatorColorMap[level]}` }}
      />
      {level}
    </div>
  );
}
