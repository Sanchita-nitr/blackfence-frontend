import { useEffect, useState } from "react";
import { VITE_REACT_URL } from "../../../../../../config";

/**
 * Props:
 * - open: boolean
 * - onClose: () => void
 * - selectedIds: string[]  (IDs to export)
 * - apiUrl?: string         (optional override)
 */
export default function ExportModal({
  open,
  onClose,
  selectedIds = [],
  apiUrl = `${VITE_REACT_URL}brandfence/api/v1/threats-data/threats-export`,
}) {
  const [exportType, setExportType] = useState("excel");
  const [exportName, setExportName] = useState("Threat_Report");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setError("");
      if (!exportName) setExportName("Threat_Report");
    }
  }, [open]);

  if (!open) return null;

  const onDownload = async () => {
    setError("");
    if (!selectedIds || selectedIds.length === 0) {
      setError("Please select at least one threat.");
      return;
    }
    if (!exportName.trim()) {
      setError("Please enter a file name.");
      return;
    }

    const payload = {
      // NOTE: keeping the key EXACTLY as you provided: "thread_id"
      // (even though other APIs use "threat_id")
      thread_id: selectedIds,
      export_name: exportName.trim(),
      export_type: exportType, // "excel" | "pdf"
    };

    setSending(true);
    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      // Try to detect if server returns a file or JSON
      const ctype = res.headers.get("content-type") || "";
      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(text || `Export failed (status ${res.status})`);
      }

      if (ctype.includes("application/json")) {
        const json = await res.json();
        // if backend returns a direct url to the file
        const url = json?.data?.url || json?.url;
        if (url) {
          window.open(url, "_blank", "noopener,noreferrer");
        } else {
          // fallback: show a simple success
          alert("Export request submitted.");
        }
      } else {
        // assume it's a blob file (xlsx/pdf)
        const blob = await res.blob();
        const a = document.createElement("a");
        const url = URL.createObjectURL(blob);
        a.href = url;

        const ext = exportType === "pdf" ? "pdf" : "xlsx";
        const safeName = exportName.replace(/[^\w\-]+/g, "_");
        a.download = `${safeName}.${ext}`;

        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      }

      onClose && onClose();
    } catch (e) {
      setError(e.message || "Failed to export.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-xl">
        {/* header */}
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h3 className="text-[15px] font-semibold">Export</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 grid place-items-center rounded hover:bg-gray-100"
            title="Close"
          >
            ✕
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-sm text-gray-600">
            Select the type you would like to export.
          </p>

          {/* type toggle */}
          <div className="inline-flex items-center rounded-lg border overflow-hidden">
            <button
              onClick={() => setExportType("excel")}
              className={`px-4 py-2 text-sm flex items-center gap-2 ${
                exportType === "excel" ? "bg-[#EAF5FF] text-[#1E73D8]" : ""
              }`}
            >
              {/* Excel icon (emoji-like) */}
              <span className="inline-grid place-items-center w-5 h-5 rounded bg-[#1E8E3E] text-white text-[11px]">
                X
              </span>
              Excel File
            </button>
            <button
              onClick={() => setExportType("pdf")}
              className={`px-4 py-2 text-sm flex items-center gap-2 border-l ${
                exportType === "pdf" ? "bg-[#FFEFF0] text-[#D12E2E]" : ""
              }`}
            >
              <span className="inline-grid place-items-center w-5 h-5 rounded bg-[#D12E2E] text-white text-[11px]">
                PDF
              </span>
              PDF File
            </button>
          </div>

          {/* file name */}
          <div>
            <input
              type="text"
              placeholder="Name the selected file"
              value={exportName}
              // onChange={(e) => setExportName(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm placeholder:text-gray-400"
            />
          </div>

          {/* optional email checkbox (visual only; omit in payload unless your API supports it) */}
          {/* <label className="flex items-center gap-2 text-sm text-gray-700 select-none">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border"
              disabled
            />
            Also send via email
          </label> */}

          {error && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-md px-3 py-2">
              {error}
            </div>
          )}
        </div>

        <div className="px-5 pb-5">
          <button
            onClick={onDownload}
            disabled={sending}
            className="w-full bg-[#2D67FF] text-white rounded-lg py-2.5 text-sm font-medium hover:opacity-95 disabled:opacity-60"
          >
            {sending ? "Preparing…" : "Download"}
          </button>
        </div>
      </div>
    </div>
  );
}
