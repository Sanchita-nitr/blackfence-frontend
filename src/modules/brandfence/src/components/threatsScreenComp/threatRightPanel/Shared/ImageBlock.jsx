// RightPanel/Shared/ImageBlock.jsx
export default function ImageBlock({ label, src }) {
  return (
    <div>
      <div className="font-semibold p-4">{label}</div>
      <img src={src} className="w-full rounded-lg border" />
    </div>
  );
}
