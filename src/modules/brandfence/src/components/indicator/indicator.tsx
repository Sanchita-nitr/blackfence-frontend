const indicatorColorMap: Record<string, string> = {
  high: "#FCB5C3",
  medium: "#F5C710",
  critical: "#FF718B",
  low: "#7FE47E",
};
export default function Indicator({ level }: { level: string }) {
  return (
    <div className="flex items-center gap-2 capitalize font-bold">
      <div
        className="w-2 h-2"
        style={{ background: `${indicatorColorMap[level]}` }}
      />
      {level}
    </div>
  );
}
