// RightPanel/Details/renderAPKInfo.jsx
import Info from "../Shared/Info";
import UrlField from "../Shared/UrlField";
import ImageList from "../Shared/ImageList";
import ImageBlock from "../Shared/ImageBlock";
import { formatDateShort } from "../utils";

export default function renderAPKInfo(detail) {
  const target = detail.targetData;

  return (
    <div className="space-y-4">
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <Info label="App Name" value={target?.app_name} />
        <Info label="Updated" value={formatDateShort(target?.date_updated)} />
        <Info label="Version" value={target?.app_current_version} />
        <Info label="Download Count" value={target?.app_download_count} />

        <UrlField label="Site URL" url={target?.site_url} />
        <UrlField label="Download Link" url={target?.app_download_link} />

        <Info label="Site Domain" value={target?.site_domain_name} />
        <Info label="File Name" value={target?.app_filename} />

        <UrlField label="HTML Link" url={target?.site_html_url} />

        <div>
          <div className="text-[#666]">App Logo</div>
          {target?.app_logo ? (
            <img
              src={target.app_logo}
              className="w-12 h-12 rounded-lg border object-contain"
            />
          ) : (
            "-"
          )}
        </div>
      </div>

      <div className="p-4 border bg-[#E4E5E55E] rounded-md space-y-4">
        {target?.app_site_title && (
          <p className="text-sm font-semibold">{target.app_site_title}</p>
        )}

        {target?.app_description && (
          <p className="text-sm leading-6 text-[#4a4a4a] whitespace-pre-line">
            <b>Description:</b> {target.app_description}
          </p>
        )}

        <ImageList label="App Images" items={target?.app_images} />

        {target?.screenshot && (
          <ImageBlock label="Screenshot" src={target.screenshot} />
        )}
      </div>
    </div>
  );
}
