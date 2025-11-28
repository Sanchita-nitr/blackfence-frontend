// RightPanel/Shared/UrlField.jsx
import UrlButton from "../../../buttons/urlButtton";

export default function UrlField({ label, url }) {
  return (
    <div>
      <div className="text-[#666]">{label}</div>
      {url ? <UrlButton url={url} /> : <div className="text-sm">-</div>}
    </div>
  );
}
