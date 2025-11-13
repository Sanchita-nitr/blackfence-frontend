import { useEffect, useRef, useState } from "react";
import AiSummaryComp from "../../components/threatsScreenComp/aiSummaryComp";
import ThreatMonthHeatMap from "../../components/threatsScreenComp/threatMonthHeatMap";
import StatisticsCard from "../../components/threatsScreenComp/statisticsComp";
import AssetReuseCard from "../../components/threatsScreenComp/screenShotComp";
import Tab from "../../components/tab/tab";
import { VITE_REACT_URL } from "../../../../../../config";
import ExportModal from "../../components/threatsScreenComp/ExportModal";

function formatDateShort(iso) {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    return d.toLocaleString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export default function RightPanel({
  showDetails,
  selectedProfileData,
  selectedProfileIndex,
  selectedThreatId,
  selectedThreatApiUrl = `${VITE_REACT_URL}brandfence/api/v1/threats-data/get-selected-threat`,
}) {
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const mountedRef = useRef(true);
  const [isExportOpen, setIsExportOpen] = useState(false);

  // local tabs: "details" | "ai"
  const [activeTab, setActiveTab] = useState("details");

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    if (!selectedThreatId) {
      setDetail(null);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(selectedThreatApiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ threat_id: selectedThreatId }),
      signal: controller.signal,
    })
      .then(async (res) => {
        if (!res.ok) {
          const text = await res.text().catch(() => "");
          throw new Error(`API error ${res.status}: ${text || res.statusText}`);
        }
        return res.json();
      })
      .then((resp) => {
        if (!mountedRef.current) return;
        setDetail(resp?.data ?? null);
      })
      .catch((err) => {
        if (!mountedRef.current) return;
        if (err.name === "AbortError") return;
        setError(err.message || "Failed to load threat detail");
        setDetail(null);
      })
      .finally(() => {
        if (!mountedRef.current) return;
        setLoading(false);
      });

    return () => controller.abort();
  }, [selectedThreatId, selectedThreatApiUrl]);

  // convenience getters with safe fallbacks
  const title =
    detail?.targetData?.post_owner_name ||
    selectedProfileData?.advertiser ||
    "N/A";
  const platform = detail?.requestMetaData?.platform || "Android app";
  const displayDate = formatDateShort(
    detail?.createdAt || detail?.targetData?.datetime
  );

  // ---------- UI blocks ----------
  const Header = () => (
    <div className="flex items-start justify-between">
      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-[#2C2C2C] font-semibold text-[20px] leading-tight">
            {title}
          </h1>
          <span className="inline-flex items-center px-3 py-1 rounded-2xl  bg-[#EBEFF3] text-[#2C2C2C]">
            {platform}
          </span>
          {/* Request takedown button */}
          <button className="ml-2 inline-flex items-center gap-2 px-3 py-2 bg-[#1E64C8] text-[#ECF4FF]  rounded-lg hover:opacity-95">
            Request Takedown
          </button>
        </div>
        <div className=" text-[#808080] mt-1">{displayDate}</div>
      </div>

      {/* Share button (inline SVG, no new imports) */}
      <button
        className="w-9 h-9 rounded-lg border grid place-items-center hover:bg-gray-50"
        title="Export"
        onClick={() => setIsExportOpen(true)}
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
  );

  const Tabs = () => (
    <div className="mt-4">
      <div className="flex items-center gap-2">
        <button
          onClick={() => setActiveTab("details")}
          className={`px-3 py-1.5 rounded-lg text-sm ${
            activeTab === "details"
              ? "bg-[#EEF1FF] text-[#2D67FF] font-medium"
              : "text-[#444] hover:bg-gray-100"
          }`}
        >
          Details
        </button>
        <button
          onClick={() => setActiveTab("ai")}
          className={`px-3 py-1.5 rounded-lg text-sm flex items-center gap-1 ${
            activeTab === "ai"
              ? "bg-[#EEF1FF] text-[#2D67FF] font-medium"
              : "text-[#444] hover:bg-gray-100"
          }`}
        >
          {/* sparkle icon */}
          <svg
            className="w-4 h-4 text-[#8B5CF6]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2l1.8 4.3L18 8l-4.2 1.7L12 14l-1.8-4.3L6 8l4.2-1.7L12 2z" />
          </svg>
          AI Summary
        </button>
      </div>
    </div>
  );

  const Pill = ({ children }) => (
    <span className="inline-flex items-center px-2 py-1 rounded-md  bg-white border">
      {children}
    </span>
  );

  const DetailsView = () => {
    if (loading)
      return <div className="text-sm text-gray-500 mt-6">Loading details…</div>;
    if (error)
      return <div className="text-sm text-red-600 mt-6">Error: {error}</div>;
    if (!detail)
      return (
        <div className="text-sm text-gray-500 mt-6">
          Select a threat to view details.
        </div>
      );

    const sources = detail?.requestMetaData?.platform
      ? detail?.requestMetaData?.platform
      : "N/A";

    const indicators = [
      "Brand Name Misuse",
      "Logo Match",
      "Brand Name Mentions",
    ];

    const pkg =
      detail?.targetData?.android_package ||
      "customer.brinsmobile.brins.my.com.infoconnect";

    // media
    const snapshot = detail?.targetData?.media_post?.snapshot;
    const images = Array.isArray(detail?.targetData?.media_post?.images)
      ? detail.targetData.media_post.images
      : [];

    return (
      <div className="mt-4 space-y-4 ">
        {/* summary top card */}
        <div className=" p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className=" text-[#666]">App Name</div>
              <div className="text-sm font-medium text-[#111]">
                {selectedProfileData?.advertiser || "BRINSmobile"}
              </div>
            </div>
            <div>
              <div className=" text-[#666]">Updated Date</div>
              <div className="text-sm font-medium text-[#111]">
                {formatDateShort(detail?.updatedAt || detail?.createdAt)}
              </div>
            </div>

            <div>
              <div className=" text-[#666]">Package Name</div>
              <div className="text-sm font-medium text-[#111] break-all">
                {pkg}
              </div>
            </div>

            <div>
              <div className=" text-[#666]">Sources</div>
              <div className="flex flex-wrap gap-2 mt-1">{sources}</div>
            </div>

            <div>
              <div className=" text-[#666]">Download Link</div>
              <Pill>URL</Pill>
            </div>

            {/* <div>
              <div className=" text-[#666]">Icon</div>
              <div className="w-6 h-6 rounded-md border inline-flex items-center justify-center">
                <svg
                  className="w-4 h-4 text-[#2D67FF]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2a10 10 0 100 20 10 10 0 000-20z" />
                </svg>
              </div>
            </div> */}
          </div>

          {/* indicators */}
          <div className="mt-4">
            <div className=" text-[#666]">Indicators</div>
            <div className="flex flex-wrap gap-2">
              {indicators.map((t) => (
                <span key={t} className="px-3 py-1  border rounded-md bg-white">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 border border-[#E4E5E55E] bg-[#E4E5E55E] rounded-md">
          {/* source content */}
          <div className="p-4">
            <div className="text-base font-semibold text-[#222]">
              Source Content
            </div>
            <div className="text-sm font-semibold text-[#222] mt-2">
              About {selectedProfileData?.advertiser || "BRINSmobile"}
            </div>
            <p className="text-sm text-[#4a4a4a] mt-2 leading-6">
              {detail?.targetData?.user_data?.description ||
                "BRINS Mobile is a BRINS insurance product sales service…"}
            </p>
          </div>

          {/* images */}
          {(snapshot || images.length > 0) && (
            <div>
              <div className="font-semibold p-4">Screenshot</div>
              <div className="">
                {snapshot && (
                  <img
                    src={snapshot}
                    alt="snapshot"
                    className="w-full rounded-lg border"
                  />
                )}
                {images.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt={`img-${i}`}
                    className="w-full rounded-lg border object-cover"
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  const AISummaryView = () => (
    <div className="mt-4 space-y-4">
      {/* AI Summary panel (styled like screenshot) */}
      <div className="bg-[#F8F7FF] border border-[#E7E2FF] rounded-lg p-5">
        <div className="text-base font-semibold text-[#222] flex items-center gap-2">
          Threat Description
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#F1EAFE] text-[#8B5CF6] border border-[#E7D9FF]">
            Generated by AI
          </span>
        </div>
        <p className="mt-2 text-sm leading-6 text-[#3f3f46]">
          {detail?.ai_summary?.description ||
            "An unauthorized application impersonates the official brand by using its name and logo, potentially deceiving users. It poses high risk of fraud and misuse."}
        </p>

        <div className="mt-4 text-base font-semibold text-[#222]">Impact:</div>
        <p className="mt-1 text-sm leading-6 text-[#3f3f46]">
          {detail?.ai_summary?.impact ||
            "Users may believe the app is official, leading to potential credential theft, financial loss, and brand-reputation damage."}
        </p>

        <div className="mt-4 text-base font-semibold text-[#222]">
          Recommended Actions:
        </div>
        <p className="mt-1 text-sm leading-6 text-[#3f3f46]">
          {detail?.ai_summary?.actions ||
            "Request takedown immediately, monitor for similar apps, and educate users to download only from verified sources."}
        </p>
      </div>
    </div>
  );

  const GroupInsights = () => (
    <div className="mt-6 space-y-6">
      <AiSummaryComp summary={String(selectedProfileIndex ?? 0)} />
      <ThreatMonthHeatMap summary={String(selectedProfileIndex ?? 0)} />
      <StatisticsCard summary={String(selectedProfileIndex ?? 0)} />
      <AssetReuseCard summary={String(selectedProfileIndex ?? 0)} />
    </div>
  );

  return (
    <div className="w-1/2 bg-[#F8F9FC] p-6 overflow-y-auto rounded-lg border-2 border-[#F8F9FC] shadow-2xl">
      <Header />
      <Tabs />

      {/* Main body */}
      {activeTab === "details" && <DetailsView />}
      {activeTab === "ai" && <AISummaryView />}

      {/* Optional group insights block toggled by your Group Threat switch */}
      {showDetails && (
        <div className="mt-8">
          <GroupInsights />
        </div>
      )}
      <ExportModal
        open={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        // use the currently opened threat; if nothing selected, modal will show validation
        selectedIds={selectedThreatId ? [selectedThreatId] : []}
      />
    </div>
  );
}
