import { useEffect, useState, useRef } from "react";
import ThreatsItem from "../../components/threatsScreenComp/ThreatsItem";
import ThreatGroupList from "../../components/threatsScreenComp/ThreatsGroupList";
import Pagination from "../../components/Pagination";
import Color from "../../assets/colors.png";
import filter from "../../assets/dataLeaksIcons/filterIcon.svg";
import exportsIcon from "../../assets/dataLeaksIcons/downloadIcon.svg";
import youtubeIcon from "../../assets/Logo.png";
import facebookIcon from "../../assets/Logo.png";
import instagramIcon from "../../assets/Logo.png";
import { VITE_REACT_URL } from "../../../../../../config";

const DEFAULT_API_URL = `${VITE_REACT_URL}brandfence/v1/threats-data/getthreats`;

// map severity values to your UI levels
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

// Cleans filters recursively: removes empty strings, null, undefined, empty arrays and empty objects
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
}) {
  const [items, setItems] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    // Clean filters so we don't send empty date strings or empty arrays
    const cleanedFilters = cleanFilters(filters || {});

    // Build payload: only include search if present; include filters only if non-empty object,
    // otherwise send filters: {} as per your initial payload requirement
    const payload = {
      page: Number(currentPage) || 1,
      items_per_page: Number(itemsPerPage) || 10,
      ...(search ? { search: String(search).trim() } : {}),
      ...(Object.keys(cleanedFilters).length > 0
        ? { filters: cleanedFilters }
        : { filters: {} }),
    };

    // Optional debug:
    // console.log("LeftPanel payload:", payload);

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // If auth required: "Authorization": `Bearer ${token}`,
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

        // notify parent of first item's id (for default selection)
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

  return (
    <div className="w-1/2 flex flex-col gap-4 pr-4 overflow-y-auto bg-white rounded-lg p-4 border-r border-gray-200">
      <div className="flex justify-between">
        <div className="flex gap-2 items-center">
          <label className="flex items-center cursor-pointer relative">
            <input
              type="checkbox"
              className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-[#65558F] checked:bg-[#65558F] checked:border-[#65558F]"
            />
            <span className="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              ✓
            </span>
          </label>
          Selected
        </div>
        <div className="flex gap-2">
          <img src={Color} alt="color-icon" className="w-15 h-8 mt-2" />
          <img
            src={filter}
            alt="filter-icon"
            className="w-15 h-8 mt-2 cursor-pointer"
            onClick={() => onOpenFilters && onOpenFilters()}
          />

          <img src={exportsIcon} alt="export-icon" className="w-15 h-8 mt-2" />
        </div>
      </div>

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
                    isSelected={
                      typeof selectedThreatId !== "undefined" &&
                      selectedThreatId === th.id
                    }
                    onClick={() => {
                      // call local selection behaviour if any
                      onItemClick && onItemClick(th.id);
                    }}
                  />
                ))}
              </div>

              <div className="sticky bottom-0 bg-[#F6F9FF] py-2 border rounded-lg mt-2">
                <Pagination
                  currentPage={currentPage}
                  totalItems={totalItems}
                  itemsPerPage={itemsPerPage}
                  onPageChange={setCurrentPage}
                />
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
