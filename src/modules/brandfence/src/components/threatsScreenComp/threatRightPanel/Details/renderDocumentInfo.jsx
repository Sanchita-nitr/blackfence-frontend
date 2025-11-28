import Info from "../Shared/Info";
import UrlField from "../Shared/UrlField";
import ImageBlock from "../Shared/ImageBlock";
import { formatDateShort } from "../utils";

export default function renderDocumentInfo(detail) {
  const t = detail.targetData;

  return (
    <div className="space-y-4">

      {/* TOP INFO */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">

        <Info label="Document Title" value={t?.document_title} />

        <Info
          label="Published At"
          value={formatDateShort(t?.document_published_at)}
        />

        <Info label="Source Domain" value={t?.source_domain} />

        <UrlField label="Source Link" url={t?.source_link} />

        <Info label="Publisher" value={t?.document_publisher_name} />

        <UrlField
          label="Publisher Profile"
          url={t?.document_publisher_link}
        />

        <UrlField
          label="Download File"
          url={t?.file_url}
        />

        <Info label="Views" value={t?.views} />

        <Info
          label="Scraped At"
          value={formatDateShort(t?.document_scrapped_at)}
        />
      </div>

      {/* SCREENSHOT */}
      <div className="p-4 border bg-[#E4E5E55E] rounded-md space-y-4">
        {t?.screenshot_url && (
          <ImageBlock label="Screenshot" src={t.screenshot_url} />
        )}
      </div>
    </div>
  );
}
