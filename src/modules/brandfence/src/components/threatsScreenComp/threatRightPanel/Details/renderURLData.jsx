// RightPanel/Details/renderURLThreat.jsx
import Info from "../Shared/Info";
import UrlField from "../Shared/UrlField";
import ImageBlock from "../Shared/ImageBlock";
import { formatDateShort } from "../utils";

export default function renderURLThreat(detail) {
  const t = detail.targetData;

  return (
    <div className="space-y-4">

      {/* Top Info Section */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">

        <UrlField label="URL" url={t?.link} />

        <Info
          label="Scraped At"
          value={formatDateShort(t?.scraped_at)}
        />

        <Info label="Domain" value={t?.domain} />
        <Info label="Title" value={t?.title} />

        <Info
          label="HTTP Status"
          value={t?.status_code}
        />

        <Info
          label="Has Captcha"
          value={t?.has_captcha ? "Yes" : "No"}
        />

        <UrlField 
          label="HTML Content File" 
          url={t?.html_content_url} 
        />

        <UrlField
          label="Redirect URL"
          url={t?.redirect_url}
        />
      </div>

      {/* Screenshot Section */}
      <div className="p-4 border bg-[#E4E5E55E] rounded-md space-y-4">
        {t?.screenshot && (
          <ImageBlock label="Screenshot" src={t.screenshot} />
        )}
      </div>
    </div>
  );
}
