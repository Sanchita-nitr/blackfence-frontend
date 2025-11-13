import { useEffect, useState, useRef } from "react";
import ThreatsItem from "../../components/threatsScreenComp/ThreatsItem";
import ThreatGroupList from "../../components/threatsScreenComp/ThreatsGroupList";
import Pagination from "../../components/Pagination";
import filter from "../../assets/dataLeaksIcons/filterIcon.svg";
import exportsIcon from "../../assets/dataLeaksIcons/downloadIcon.svg";
import youtubeIcon from "../../assets/Logo.png";
import facebookIcon from "../../assets/Logo.png";
import instagramIcon from "../../assets/Logo.png";
import { VITE_REACT_URL } from "../../../../../../config";
import greenTickIcon from "../../assets/greenTick.svg";
import redTickIcon from "../../assets/redTick.svg";
import yellowTickIcon from "../../assets/YellowTick.svg";
import pickTickIcon from "../../assets/pinkTick.svg";
import dateFilterIcon from "../../assets/dateFilter.svg";
import leftMoveIcon from "../../assets/leftMove.svg";
import rightMoveIcon from "../../assets/rightMove.svg";
import ExportModal from "../../components/threatsScreenComp/ExportModal";

const DEFAULT_API_URL = `${VITE_REACT_URL}brandfence/api/v1/threats-data/getthreats`;
const UPDATE_BOOKMARK_API = `${VITE_REACT_URL}brandfence/api/v1/threats-data/update-threats`;

function mapSeverityToLevel(sev) {
  if (!sev) return "low";
  const s = sev.toString().toLowerCase();
  if (s.includes("high")) return "high";
  if (s.includes("medium")) return "medium";
  if (s.includes("low")) return "low";
  return "low";
}

function formatDate(iso) {
  try {
    if (!iso) return "";
    const dt = new Date(iso);
    return dt.toLocaleString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso || "";
  }
}

function pickIconBySource(source) {
  if (!source) return youtubeIcon;
  const s = source.toString().toLowerCase();
  if (s.includes("facebook")) return facebookIcon;
  if (s.includes("youtube")) return youtubeIcon;
  if (s.includes("instagram")) return instagramIcon;
  return youtubeIcon;
}

function cleanFilters(obj) {
  if (!obj || typeof obj !== "object") return {};

  const result = {};
  for (const key of Object.keys(obj)) {
    const value = obj[key];
    if (value === "" || value === null || value === undefined) continue;

    if (Array.isArray(value)) {
      const filtered = value.filter(
        (v) => v !== "" && v !== null && v !== undefined
      );
      if (filtered.length > 0) result[key] = filtered;
    } else if (typeof value === "object") {
      const cleanedChild = cleanFilters(value);
      if (Object.keys(cleanedChild).length > 0) result[key] = cleanedChild;
    } else {
      result[key] = value;
    }
  }
  return result;
}

export default function LeftPanel({
  showDetails,
  currentPage,
  itemsPerPage,
  setCurrentPage,
  jsonData,
  expandedGroups,
  toggleGroup,
  apiUrl = DEFAULT_API_URL,
  search = "",
  filters = null,
  icons = [youtubeIcon, facebookIcon, instagramIcon],
  onOpenFilters,
  onItemsLoaded,
  onItemClick,
  selectedThreatId,
  onApplyDateRange,
}) {
  const [items, setItems] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const mountedRef = useRef(true);

  const [selectedIds, setSelectedIds] = useState(new Set());
  const [selectAllChecked, setSelectAllChecked] = useState(false);

  const [isExportOpen, setIsExportOpen] = useState(false);
  const [bookmarkingIds, setBookmarkingIds] = useState(new Set());

  // date range popover UI state
  const [showDatePopover, setShowDatePopover] = useState(false);
  const [dateStart, setDateStart] = useState(
    filters?.date?.detection_start || ""
  );
  const [dateEnd, setDateEnd] = useState(filters?.date?.detection_end || "");

  // ---- date validation derived state ----
  const todayStr = new Date().toISOString().slice(0, 10);
  const bothPicked = Boolean(dateStart) && Boolean(dateEnd);
  const inFuture =
    (dateStart && dateStart > todayStr) || (dateEnd && dateEnd > todayStr);
  const wrongOrder = bothPicked && dateStart > dateEnd;
  const dateError = inFuture
    ? "Dates cannot be in the future."
    : wrongOrder
    ? "End date must be on or after start date."
    : "";
  const canApply = bothPicked && !dateError;

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    // keep local date inputs in sync when parent filters change
    setDateStart(filters?.date?.detection_start || "");
    setDateEnd(filters?.date?.detection_end || "");
  }, [filters?.date?.detection_start, filters?.date?.detection_end]);

  useEffect(() => {
    // remove any selected ids that are no longer in items
    const itemIds = new Set(items.map((i) => i.id));
    setSelectedIds((prev) => {
      const next = new Set([...prev].filter((id) => itemIds.has(id)));
      setSelectAllChecked(next.size > 0 && next.size === items.length);
      return next;
    });
  }, [items]);

  useEffect(() => {
    const cleanedFilters = cleanFilters(filters || {});
    const payload = {
      page: Number(currentPage) || 1,
      items_per_page: Number(itemsPerPage) || 10,
      ...(search ? { search: String(search).trim() } : {}),
      ...(Object.keys(cleanedFilters).length > 0
        ? { filters: cleanedFilters }
        : { filters: {} }),
    };

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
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

        const dataRoot = resp?.data || {};
        const results = Array.isArray(dataRoot.results) ? dataRoot.results : [];
        const total = Number(dataRoot.total || results.length || 0);

        const normalized = results.map((r, idx) => {
          const id = r.id || r._id || `${Date.now()}-${idx}`;
          const level = mapSeverityToLevel(r.severity || r.level);
          const date = formatDate(r.created || r.detected_at || r.timestamp);
          const description =
            r.title || r.description || r.summary || "No description";
          const icon = pickIconBySource(r.source);
          return { id, level, date, description, icon, raw: r };
        });

        setItems(normalized);
        setTotalItems(total);

        if (typeof onItemsLoaded === "function") {
          const firstId = normalized.length > 0 ? normalized[0].id : null;
          onItemsLoaded(firstId);
        }
      })
      .catch((err) => {
        if (!mountedRef.current) return;
        if (err.name === "AbortError") return;
        setError(err.message || "Failed to fetch threat data");
        setItems([]);
        setTotalItems(0);
      })
      .finally(() => {
        if (!mountedRef.current) return;
        setLoading(false);
      });

    return () => {
      controller.abort();
    };
  }, [apiUrl, currentPage, itemsPerPage, search, JSON.stringify(filters)]);

  function toggleSelect(id) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      setSelectAllChecked(next.size > 0 && next.size === items.length);
      return next;
    });
  }

  function toggleSelectAll() {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (selectAllChecked) {
        next.clear();
        setSelectAllChecked(false);
      } else {
        items.forEach((it) => next.add(it.id));
        setSelectAllChecked(true);
      }
      return next;
    });
  }

  const selectedCount = selectedIds.size;

  // top pagination helpers
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(totalItems, currentPage * itemsPerPage);

  function goPrevPage() {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  }
  function goNextPage() {
    if (endItem < totalItems) setCurrentPage(currentPage + 1);
  }

  // date popover apply
  function applyDateRange() {
    if (!canApply) return;
    setShowDatePopover(false);
    if (typeof onApplyDateRange === "function") {
      onApplyDateRange({ start: dateStart, end: dateEnd });
    } else {
      onOpenFilters && onOpenFilters();
    }
  }

  async function handleToggleBookmark(id, next) {
    // mark as busy
    setBookmarkingIds((prev) => new Set(prev).add(id));

    // optimistic UI
    setItems((prev) =>
      prev.map((it) =>
        it.id === id ? { ...it, raw: { ...it.raw, bookmarked: next } } : it
      )
    );

    try {
      const res = await fetch(UPDATE_BOOKMARK_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ thread_id: [id], bookmark: next }),
      });

      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error(txt || `HTTP ${res.status}`);
      }
      // success → nothing else to do
    } catch (e) {
      // revert optimistic change
      setItems((prev) =>
        prev.map((it) =>
          it.id === id ? { ...it, raw: { ...it.raw, bookmarked: !next } } : it
        )
      );
      console.error("Bookmark update failed:", e);
      // optional UX; replace with your toast if you have one
      alert("Failed to update bookmark. Please try again.");
    } finally {
      setBookmarkingIds((prev) => {
        const n = new Set(prev);
        n.delete(id);
        return n;
      });
    }
  }

  return (
    <div className="w-2/3 flex flex-col gap-4 pr-4 overflow-y-auto bg-gray-100 rounded-lg p-4 border-r border-gray-200">
      {/* Header: left global select + results count; right top pagination + export */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <label className="flex items-center cursor-pointer relative">
            <input
              type="checkbox"
              checked={selectAllChecked}
              onChange={toggleSelectAll}
              className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-[#0E4DA6] checked:bg-[#0E4DA6] checked:border-[#0E4DA6]"
              aria-label="Select all visible"
            />
            <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              ✓
            </span>
          </label>

          <div className="flex items-center gap-3">
            <div className="px-3 py-1 text-[#797979]">
              {selectedCount} Selected
            </div>
          </div>
          <button
            className="p-1 rounded hover:bg-gray-100"
            title="Export"
            onClick={() => setIsExportOpen(true)}
          >
            <img src={exportsIcon} alt="export" className="w-6 h-6" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          {/* top pagination summary */}
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <div>{`${startItem} - ${endItem} of ${totalItems}`}</div>
            <button
              onClick={goPrevPage}
              disabled={currentPage === 1}
              className="p-1 rounded hover:bg-gray-100 disabled:opacity-40"
            >
              <img src={leftMoveIcon} alt="left" />
            </button>
            <button
              onClick={goNextPage}
              disabled={endItem >= totalItems}
              className="p-1 rounded hover:bg-gray-100 disabled:opacity-40"
            >
              <img src={rightMoveIcon} alt="right" />
            </button>
          </div>
        </div>
      </div>

      {/* Controls row: filter, date filter w/popover, color chips, selected badge */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={filter}
            alt="filter"
            className="w-8 h-8 cursor-pointer"
            onClick={() => onOpenFilters && onOpenFilters()}
          />

          {/* Date filter button */}
          <div className="relative">
            <button
              className="flex items-center px-3 py-1"
              onClick={() => setShowDatePopover((s) => !s)}
            >
              <img src={dateFilterIcon} alt="date filter" />
            </button>

            {/* Date range popover */}
            {showDatePopover && (
              <div className="absolute left-0 mt-2 w-64 bg-white border rounded shadow-lg p-3 z-30">
                <label className="block text-xs text-gray-600">Start</label>
                <input
                  type="date"
                  value={dateStart || ""}
                  onChange={(e) => setDateStart(e.target.value)}
                  className="w-full border rounded px-2 py-1 mb-2"
                  max={todayStr} // disallow future start
                />

                <label className="block text-xs text-gray-600">End</label>
                <input
                  type="date"
                  value={dateEnd || ""}
                  onChange={(e) => setDateEnd(e.target.value)}
                  className="w-full border rounded px-2 py-1"
                  max={todayStr} // disallow future end
                  min={dateStart || undefined} // UX hint: end >= start
                />

                {/* validation message */}
                {dateError && (
                  <div className="mt-2 text-[11px] text-red-600">
                    {dateError}
                  </div>
                )}

                <div className="mt-3 flex justify-end gap-2">
                  <button
                    className="px-3 py-1 rounded border text-sm"
                    onClick={() => {
                      setShowDatePopover(false);
                      setDateStart(filters?.date?.detection_start || "");
                      setDateEnd(filters?.date?.detection_end || "");
                    }}
                  >
                    Cancel
                  </button>
                  <button
                    className={`px-3 py-1 rounded text-sm text-white ${
                      canApply
                        ? "bg-[#65558F] hover:opacity-95"
                        : "bg-[#A7A1B9] cursor-not-allowed"
                    }`}
                    onClick={applyDateRange}
                    disabled={!canApply}
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center ml-2">
            <div className="flex items-center gap-2 ml-3">
              <img
                src={redTickIcon}
                alt="critical"
                className="w-5 h-5"
                title="Critical"
              />
            </div>

            <div className="flex items-center gap-2 ml-3">
              <img
                src={pickTickIcon}
                alt="high"
                className="w-5 h-5"
                title="High"
              />
            </div>

            <div className="flex items-center gap-2 ml-3">
              <img
                src={yellowTickIcon}
                alt="medium"
                className="w-5 h-5"
                title="Medium"
              />
            </div>

            <div className="flex items-center gap-2 ml-3">
              <img
                src={greenTickIcon}
                alt="low"
                className="w-5 h-5"
                title="Low"
              />
            </div>
          </div>
        </div>
      </div>

      {/* content */}
      {showDetails ? (
        <ThreatGroupList
          jsonData={jsonData}
          expandedGroups={expandedGroups}
          toggleGroup={toggleGroup}
          icons={icons}
        />
      ) : (
        <>
          {loading && (
            <div className="p-4 text-sm text-gray-500">Loading threats…</div>
          )}
          {error && (
            <div className="p-4 text-sm text-red-600">Error: {error}</div>
          )}

          {!loading && !error && items.length === 0 && (
            <div className="p-4 text-sm text-gray-500">No threats found</div>
          )}

          {!loading && !error && items.length > 0 && (
            <>
              <div className="space-y-3">
                {items.map((th) => (
                  <ThreatsItem
                    key={th.id}
                    id={th.id}
                    level={th.level}
                    date={th.date}
                    icon={th.icon}
                    description={th.description}
                    allData={th}
                    isSelected={
                      typeof selectedThreatId !== "undefined" &&
                      selectedThreatId === th.id
                    }
                    isChecked={selectedIds.has(th.id)}
                    onCheckboxChange={() => toggleSelect(th.id)}
                    onClick={() => {
                      onItemClick && onItemClick(th.id);
                    }}
                    onToggleBookmark={handleToggleBookmark}
                    bookmarkDisabled={bookmarkingIds.has(th.id)}
                  />
                ))}
              </div>

              {/* If you want bottom pagination back, uncomment this block */}
              {/* <div className="fixed right-6 bottom-6 z-40">
                <div className="bg-white shadow-md rounded-lg p-2">
                  <Pagination
                    currentPage={currentPage}
                    totalItems={totalItems}
                    itemsPerPage={itemsPerPage}
                    onPageChange={(p) => {
                      setCurrentPage(p);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  />
                </div>
              </div> */}
            </>
          )}
        </>
      )}

      {/* Export modal */}
      <ExportModal
        open={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        selectedIds={Array.from(selectedIds)}
      />
    </div>
  );
}
