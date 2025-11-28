import { useEffect, useRef, useState, useCallback } from "react";
import ExportModal from "../../components/threatsScreenComp/ExportModal";
import { selectedThreatsApi } from "../../../../../Store/Brandfence/API/ThreatsSlice";
import { useDispatch } from "react-redux";
import aiIcon from "../../assets/threadIntelligence/AI.svg";
import UrlButton from "../buttons/urlButtton";
import VideoPlayer from "../player/videoPlayer";

const formatDateShort = (iso) => {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
};

export default function RightPanel({ selectedThreatId }) {
  const dispatch = useDispatch();

  const [detail, setDetail] = useState(null);
  const [activeTab, setActiveTab] = useState("details");
  const [modalOpen, setModalOpen] = useState(false);

  const mounted = useRef(true);

  // ---------------- EFFECT: Mount Cleanup ----------------
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  // ---------------- EFFECT: Fetch Threat ----------------
  useEffect(() => {
    if (!selectedThreatId) {
      setDetail(null);
      return;
    }

    let cancelled = false;

    dispatch(selectedThreatsApi({ threat_id: selectedThreatId }))
      .unwrap()
      .then((resp) => {
        if (!mounted.current || cancelled) return;
        setDetail(resp?.data?.data ?? null);
      })
      .catch(() => {
        if (!mounted.current || cancelled) return;
        setDetail(null);
      });

    return () => (cancelled = true);
  }, [selectedThreatId, dispatch]);

  // ---------------- META ----------------
  const title = detail?.targetData?.post_owner_name || detail?.targetData?.app_name || "N/A";
  const platform =
    detail?.requestMetaData?.platform?.toLowerCase().replace(/^\w/, (c) =>
      c.toUpperCase()
    ) || "Android app";

  const displayDate =
    formatDateShort(detail?.createdAt) ||
    formatDateShort(detail?.targetData?.datetime);

  // ---------------- HEADER UI ----------------
  const Header = useCallback(
    () => (
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-[#2C2C2C] font-medium text-[20px]">
              {title}
            </h1>

            <span className="inline-flex items-center px-3 py-1 rounded-2xl bg-[#EBEFF3] text-[#2C2C2C] text-sm">
              {platform}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-3 py-2 bg-[#1E64C8] text-[#ECF4FF] rounded-lg hover:opacity-90">
            Request Takedown
          </button>

          <button
            className="w-9 h-9 rounded-lg border grid place-items-center hover:bg-gray-50"
            onClick={() => setModalOpen(true)}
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
    ),
    [title, platform]
  );

  // ---------------- TABS ----------------
  const Tabs = () => (
    <div className="mt-4 flex gap-2">
      <button
        onClick={() => setActiveTab("details")}
        className={`px-3 py-1.5 text-sm ${activeTab === "details"
          ? "border-b-2 border-[#1E64C8] text-[#1E64C8]"
          : "text-[#444]"
          }`}
      >
        Details
      </button>

      <button
        onClick={() => setActiveTab("ai")}
        className={`px-3 py-1.5 text-sm flex items-center gap-1 ${activeTab === "ai"
          ? "border-b-2 border-[#1E64C8] text-[#1E64C8]"
          : "text-[#444]"
          }`}
      >
        <img src={aiIcon} alt="" className="w-4 h-4" />
        AI Recommendation
      </button>
    </div>
  );

  // ---------------- DETAILS VIEW ----------------
  const DetailsView = () => {
    if (!detail)
      return (
        <div className="mt-6 text-sm text-gray-500">
          Select a threat to view details.
        </div>
      );

    const { targetData, requestMetaData } = detail;

    const updatedDate = formatDateShort(
      detail?.updatedAt || detail?.createdAt
    );

    return (
      <>
        {detail?.requestMetaData.outputDataType === "POST_DATA" && (
          <div className="space-y-4">
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <Info label="Post Owner" value={targetData?.post_owner_name} />
                <Info label="Updated" value={updatedDate} />
                <div>
                  <div className="text-[#666]">Post Owner link</div>

                  {detail?.targetData?.post_owner_link ? (
                    <UrlButton url={detail.targetData.post_owner_link} />
                  ) : (
                    <div className="text-sm text-gray-500">-</div>
                  )}
                </div>
                <div>
                  <div className="text-[#666]">Post link</div>
                  {detail?.targetData?.post_owner_link ? (
                    <UrlButton url={detail.targetData.post_link} />
                  ) : (
                    <div className="text-sm text-gray-500">-</div>
                  )}
                </div>
                <Info label="Posted date" value={formatDateShort(targetData?.datetime)} />
                {requestMetaData?.platform === "YOUTUBE" && (
                  <Info label="Video Duration" value={targetData?.video_duration} />
                )}
              </div>
            </div>

            <div className="p-4 border bg-[#E4E5E55E] rounded-md">
              {targetData?.post_title && (
                <div>
                  <p className="mt-2 text-sm leading-6 text-[#4a4a4a]">
                    About {targetData?.post_title ||
                      "content not available"}
                  </p>
                </div>

              )}
              {targetData?.post_content && (
                <div>

                  <p className="mt-2 text-sm leading-6 text-[#4a4a4a]">
                    <b>Post content:</b> {targetData?.post_content ||
                      "content not available"}
                  </p>
                </div>
              )}
              {Array.isArray(targetData?.media_post?.images) &&
                (targetData.media_post.images.length > 0 && (
                  <div>
                    <div className="font-semibold p-4">Images</div>
                    <div className="space-y-4">
                      {targetData.media_post.images.map((src, i) => (
                        <img key={i} src={src} alt={`img-${i}`} className="w-full rounded-lg border" />
                      ))}
                    </div>
                  </div>
                ))}
              {Array.isArray(targetData?.media_post?.videos) && (
                targetData.media_post.videos.length > 0 && (
                  <div>
                    <div className="font-semibold p-4">Videos</div>

                    <div className="space-y-4">
                      {targetData.media_post.videos.map((videoObj, i) => (
                        <VideoPlayer key={i} src={videoObj.header} />
                      ))}
                    </div>
                  </div>
                )
              )}
              {targetData?.media_post?.snapshot && (
                <div>
                  <div className="font-semibold p-4">Screenshot</div>
                  <img
                    src={targetData.media_post.snapshot}
                    alt="snapshot"
                    className="w-full rounded-lg border"
                  />
                </div>
              )}
              {targetData?.media_post?.thumbnail && (
                <div>
                  <div className="font-semibold p-4">Thumbnail</div>
                  <img
                    src={targetData.media_post.thumbnail}
                    alt="snapshot"
                    className="w-full rounded-lg border"
                  />
                </div>
              )}
            </div>
          </div>
        )}
        {detail?.requestMetaData?.outputDataType === "APK_INFO" && (
          <div className="space-y-4">

            {/* TOP SECTION */}
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">

                <Info label="App Name" value={targetData?.app_name} />
                <Info label="Updated" value={formatDateShort(targetData?.date_updated)} />
                <Info label="Current Version" value={targetData?.app_current_version} />
                <Info label="Download Count" value={targetData?.app_download_count} />

                {/* Site URL */}
                <div>
                  <div className="text-[#666]">Site URL</div>
                  {targetData?.site_url ? (
                    <UrlButton url={targetData.site_url} />
                  ) : (
                    <div className="text-sm text-gray-500">-</div>
                  )}
                </div>

                {/* Download Link */}
                <div>
                  <div className="text-[#666]">Download Link</div>
                  {targetData?.app_download_link ? (
                    <UrlButton url={targetData.app_download_link} />
                  ) : (
                    <div className="text-sm text-gray-500">-</div>
                  )}
                </div>
                <Info label="Site Domain" value={targetData?.site_domain_name} />
                <Info
                  label="File name"
                  value={targetData.app_filename}
                />
                {/* <Info
                  label="App size"
                  value={targetData.app_size}
                /> */}
                <div>
                  <div className="text-[#666]">HTML Link</div>
                  {targetData?.site_html_url ? (
                    <UrlButton url={targetData.site_html_url} />
                  ) : (
                    <div className="text-sm text-gray-500">-</div>
                  )}
                </div>
                <div>

                  <div className="text-[#666]">App Logo</div>
                  {targetData?.app_logo ? (
                    <img
                      src={targetData.app_logo}
                      alt="App Logo"
                      className="w-12 h-12 rounded-lg border object-contain"
                    />

                  ) : (
                    <div className="text-sm text-gray-500">-</div>
                  )}
                </div>


              </div>
            </div>

            {/* DESCRIPTION + TITLE */}
            <div className="p-4 border bg-[#E4E5E55E] rounded-md">

              {targetData?.app_site_title && (
                <div className="p-2">
                  <p className="text-sm font-semibold text-[#222]">
                    {targetData.app_site_title}
                  </p>
                </div>
              )}

              {targetData?.app_description && (
                <div className="p-2">
                  <p className="text-sm leading-6 text-[#4a4a4a]">
                    <b>Description:</b> {targetData.app_description}
                  </p>
                </div>
              )}

              {/* APP LOGO */}
              {targetData?.app_logo && (
                <div>
                  <div className="font-semibold p-4">App Logo</div>
                  <img
                    src={targetData.app_logo}
                    alt="App Logo"
                    className="w-32 h-32 rounded-lg border object-contain"
                  />
                </div>
              )}

              {/* APP IMAGES */}
              {Array.isArray(targetData?.app_images) &&
                targetData.app_images.length > 0 && (
                  <div>
                    <div className="font-semibold p-4">App Images</div>
                    <div className="space-y-4">
                      {targetData.app_images.map((src, i) => (
                        <img
                          key={i}
                          src={src}
                          alt={`app-img-${i}`}
                          className="w-full rounded-lg border"
                        />
                      ))}
                    </div>
                  </div>
                )}

              {/* SCREENSHOT */}
              {targetData?.screenshot && (
                <div>
                  <div className="font-semibold p-4">Screenshot</div>
                  <img
                    src={targetData.screenshot}
                    alt="screenshot"
                    className="w-full rounded-lg border"
                  />
                </div>
              )}

              {/* SITE HTML FILE */}


            </div>
          </div>
        )}

      </>

    );
  };

  const AISummaryView = () => (
    <div className="mt-4">
      <div className="bg-[#F8F7FF] border border-[#E7E2FF] rounded-lg p-5 text-sm">
        Feature under construction
      </div>
    </div>
  );

  return (
    <div className="w-full bg-[#F8F9FC] p-6 overflow-y-auto rounded-lg shadow">
      <Header />
      <div className="text-[#808080] text-xs mt-1">{displayDate}</div>

      <Tabs />

      {activeTab === "details" ? <DetailsView /> : <AISummaryView />}

      <ExportModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedIds={selectedThreatId ? [selectedThreatId] : []}
      />
    </div>
  );
}

// ------------------- SMALL SUB COMPONENT -------------------
function Info({ label, value }) {
  return (
    <div>
      <div className="text-[#666]">{label}</div>
      <div className="font-medium text-[#111] break-all">
        {value || "-"}
      </div>
    </div>
  );
}

