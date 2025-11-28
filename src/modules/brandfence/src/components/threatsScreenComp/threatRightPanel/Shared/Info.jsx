// RightPanel/Shared/Info.jsx
export default function Info({ label, value }) {
  return (
    <div>
      <div className="text-[#666]">{label}</div>
      <div className="font-medium text-[#111] break-all">{value || "-"}</div>
    </div>
  );
}
