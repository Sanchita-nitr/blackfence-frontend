// RightPanel/Details/renderWhatsAppProfile.jsx
import Info from "../Shared/Info";
import UrlField from "../Shared/UrlField";
import ImageBlock from "../Shared/ImageBlock";
import { formatDateShort } from "../utils";

export default function renderWhatsAppProfile(detail) {
  const t = detail.targetData;

  return (
    <div className="space-y-4">

      {/* TOP INFO */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">

        <Info label="Profile Name" value={t?.profile_name} />

        <Info
          label="WhatsApp Number"
          value={t?.contact_number?.$numberLong || "-"}
        />

        <Info
          label="Displayed Number"
          value={t?.displayed_number}
        />

        <UrlField label="Profile Link" url={t?.link} />

        <Info
          label="Page Title"
          value={t?.title}
        />

        <Info
          label="Scraped At"
          value={formatDateShort(t?.scraped_at)}
        />

        <Info label="HTTP Status" value={t?.status_code} />

        {/* Profile Picture */}
        <div>
          <div className="text-[#666]">Profile Picture</div>
          {t?.profile_picture_link ? (
            <img
              src={t.profile_picture_link}
              alt="Profile"
              className="w-20 h-20 rounded-lg border object-cover"
            />
          ) : (
            <div className="text-sm text-gray-500">-</div>
          )}
        </div>
      </div>

      {/* SCREENSHOT */}
      <div className="p-4 border bg-[#E4E5E55E] rounded-md space-y-4">
        {t?.screenshot && (
          <ImageBlock label="Screenshot" src={t.screenshot} />
        )}
      </div>
    </div>
  );
}
