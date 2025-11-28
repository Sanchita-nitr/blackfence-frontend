// RightPanel/Header.jsx
export default function Header({ detail, onExport }) {
  const target = detail.targetData;

  const title =
    target?.post_owner_name ||
    target?.app_name ||
    target?.document_publisher_name ||
    target?.displayed_number ||
    target?.domain
    "N/A";

  const platform =
    detail?.requestMetaData?.platform
      ?.toLowerCase()
      ?.replace(/^\w/, (c) => c.toUpperCase()) || "-";

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <h1 className="text-[#2C2C2C] font-medium text-[20px]">{title}</h1>

        <span className="inline-flex items-center px-3 py-1 rounded-2xl bg-[#EBEFF3] text-[#2C2C2C] text-sm">
          {platform}
        </span>
      </div>

      <div className="flex items-center gap-3">
        <button className="px-3 py-2 bg-[#1E64C8] text-white rounded-lg hover:opacity-90">
          Request Takedown
        </button>

        <button
          className="w-9 h-9 rounded-lg border grid place-items-center hover:bg-gray-50"
          onClick={onExport}
        >
          <svg
            className="w-4 h-4 text-[#2D67FF]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7" />
            <path d="M16 6l-4-4-4 4" />
            <path d="M12 2v14" />
          </svg>
        </button>
      </div>
    </div>
  );
}
