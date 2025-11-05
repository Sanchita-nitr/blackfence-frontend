import { useEffect, useRef, useState } from "react";
import AiSummaryComp from "../../components/threatsScreenComp/aiSummaryComp";
import ThreatMonthHeatMap from "../../components/threatsScreenComp/threatMonthHeatMap";
import StatisticsCard from "../../components/threatsScreenComp/statisticsComp";
import AssetReuseCard from "../../components/threatsScreenComp/screenShotComp";
import Tab from "../../components/tab/tab";
import { VITE_REACT_URL } from "../../../../../../config";

function formatDateShort(iso) {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    return d.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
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
  selectedThreatApiUrl = `${VITE_REACT_URL}brandfence/v1/threats-data/get-selected-threat`,
}) {
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const mountedRef = useRef(true);

  // Tabs: "details" or "group"
  const [activeTab, setActiveTab] = useState("details");

  // if parent toggles showDetails on load, prefer group tab (but keep details if id present)
  useEffect(() => {
    if (showDetails && !selectedThreatId) setActiveTab("group");
  }, [showDetails, selectedThreatId]);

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
      headers: {
        "Content-Type": "application/json",
      },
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
        const data = resp?.data || null;
        setDetail(data);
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

  // Render helpers
  function renderDetails() {
    if (loading)
      return <div className="text-sm text-gray-500">Loading details…</div>;
    if (error)
      return <div className="text-sm text-red-600">Error: {error}</div>;
    if (!detail)
      return (
        <div className="text-sm text-gray-500">
          Select a threat to view details.
        </div>
      );

    return (
      <div className="space-y-4">
        <div className="bg-[#F7F7F7] p-4 rounded">
          <h3 className="text-sm text-gray-600">Post content</h3>
          <p className="text-base text-[#272727]">
            {detail.targetData?.post_content || "—"}
          </p>
          {detail.targetData?.hashtags?.length > 0 && (
            <div className="mt-2 flex gap-2 flex-wrap">
              {detail.targetData.hashtags.map((h) => (
                <span
                  key={h}
                  className="text-xs bg-[#eef2ff] px-2 py-1 rounded"
                >{`#${h}`}</span>
              ))}
            </div>
          )}
        </div>

        {detail.targetData?.media_post && (
          <div className="p-3 bg-white border rounded">
            <h4 className="text-sm text-gray-600 mb-2">Media</h4>
            {detail.targetData.media_post.snapshot && (
              <img
                src={detail.targetData.media_post.snapshot}
                alt="snapshot"
                className="max-w-full rounded"
              />
            )}
            {Array.isArray(detail.targetData.media_post.images) &&
              detail.targetData.media_post.images.length > 0 && (
                <div className="mt-2 flex gap-2 flex-wrap">
                  {detail.targetData.media_post.images.map((src, idx) => (
                    <img
                      key={idx}
                      src={src}
                      alt={`img-${idx}`}
                      className="w-24 h-24 object-cover rounded"
                    />
                  ))}
                </div>
              )}
          </div>
        )}

        {detail.targetData?.user_data && (
          <div className="p-3 bg-[#fff] border rounded">
            <h4 className="text-sm text-gray-600">Post owner</h4>
            <div className="flex items-center gap-4 mt-2">
              <img
                src={detail.targetData.user_data.profile_image_link_https}
                alt="avatar"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <div className="font-medium">
                  {detail.targetData.user_data.name}
                </div>
                <div className="text-xs text-gray-500">
                  {detail.targetData.user_data.handle_id}
                </div>
                <div className="text-xs text-gray-500">
                  {detail.targetData.user_data.location}
                </div>
              </div>
              <div className="ml-auto text-sm text-gray-600">
                Followers: {detail.targetData.user_data.followers_count ?? "-"}
              </div>
            </div>
          </div>
        )}

        {detail.targetData?.interactions && (
          <div className="p-3 bg-[#fff] border rounded">
            <h4 className="text-sm text-gray-600">Interactions</h4>
            <div className="flex gap-4 mt-2">
              <div>Likes: {detail.targetData.interactions.likes ?? 0}</div>
              <div>
                Retweets: {detail.targetData.interactions.retweets ?? 0}
              </div>
              <div>Replies: {detail.targetData.interactions.replies ?? 0}</div>
              <div>Views: {detail.targetData.interactions.views ?? 0}</div>
            </div>
          </div>
        )}

        <div className="p-3 bg-[#fff] border rounded">
          <h4 className="text-sm text-gray-600">Metadata</h4>
          <div className="grid grid-cols-2 gap-2 mt-2 text-sm text-gray-700">
            <div>
              <b>Severity:</b> {detail.severity}
            </div>
            <div>
              <b>Status:</b> {detail.status}
            </div>
            <div>
              <b>Threat Type:</b>{" "}
              {detail.threatType || detail.requestMetaData?.entityType}
            </div>
            <div>
              <b>Platform:</b> {detail.requestMetaData?.platform}
            </div>
          </div>
        </div>
      </div>
    );
  }

  function renderGroupInsights() {
    return (
      <div className="mt-6 space-y-6">
        <div>
          <AiSummaryComp summary={String(selectedProfileIndex ?? 0)} />
        </div>
        <div>
          <ThreatMonthHeatMap summary={String(selectedProfileIndex ?? 0)} />
        </div>
        <div>
          <StatisticsCard summary={String(selectedProfileIndex ?? 0)} />
        </div>
        <div>
          <AssetReuseCard summary={String(selectedProfileIndex ?? 0)} />
        </div>
      </div>
    );
  }

  // Tab header markup — uses Tab component if available else fallback to buttons
  const tabs = ["Details", "Group Insights"];

  return (
    <div className="w-1/2 bg-white p-7 overflow-y-auto rounded-lg">
      {/* Header area */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h1 className="text-[#2C2C2C] font-medium text-xl">
            {selectedProfileData?.advertiser || "Threat Detail"}
            <span className="bg-[#cec9da59] rounded-3xl p-2 w-fit text-sm text-[#2C2C2C] ml-2">
              {detail?.requestMetaData?.platform ||
                detail?.requestMetaData?.platform ||
                "Platform"}
            </span>
          </h1>
          <h2 className="text-xs text-[#808080]">
            {detail
              ? formatDateShort(
                  detail?.createdAt || detail?.targetData?.datetime
                )
              : ""}
          </h2>
        </div>

        {/* tabs */}
        <div className="ml-auto">
          {/* Use your Tab component if available */}
          {typeof Tab !== "undefined" ? (
            <Tab
              tabs={tabs}
              onChange={(t) =>
                setActiveTab(
                  t.toLowerCase().startsWith("details") ? "details" : "group"
                )
              }
            />
          ) : (
            <div className="flex gap-2">
              <button
                className={`px-3 py-1 rounded ${
                  activeTab === "details"
                    ? "bg-[#65558F] text-white"
                    : "bg-transparent border"
                }`}
                onClick={() => setActiveTab("details")}
              >
                Details
              </button>
              <button
                className={`px-3 py-1 rounded ${
                  activeTab === "group"
                    ? "bg-[#65558F] text-white"
                    : "bg-transparent border"
                }`}
                onClick={() => setActiveTab("group")}
                disabled={!showDetails}
                title={
                  !showDetails
                    ? "Enable Group Insights by toggling Group Threat"
                    : ""
                }
              >
                Group Insights
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Tab content */}
      <div>
        {activeTab === "details" && renderDetails()}
        {activeTab === "group" && showDetails && renderGroupInsights()}
        {activeTab === "group" && !showDetails && (
          <div className="text-sm text-gray-500">
            Group Insights are disabled. Toggle "Group Threat" to enable.
          </div>
        )}
      </div>
    </div>
  );
}
