// RightPanel/Shared/VideoList.jsx
import VideoPlayer from "../../../player/videoPlayer";

export default function VideoList({ label, items }) {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <div>
      <div className="font-semibold p-4">{label}</div>
      <div className="space-y-4">
        {items.map((v, i) => (
          <VideoPlayer key={i} src={v.header || v} />
        ))}
      </div>
    </div>
  );
}
