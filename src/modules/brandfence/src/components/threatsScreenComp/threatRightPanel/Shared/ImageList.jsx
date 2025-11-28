// RightPanel/Shared/ImageList.jsx
export default function ImageList({ label, items }) {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <div>
      <div className="font-semibold p-4">{label}</div>
      <div className="space-y-4">
        {items.map((src, i) => (
          <img
            key={i}
            src={src}
            alt={`img-${i}`}
            className="w-full rounded-lg border"
          />
        ))}
      </div>
    </div>
  );
}
