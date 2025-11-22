import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { threatsExportApi } from "../../../../../Store/Brandfence/API/ThreatsSlice";

export default function ExportModal({ open, onClose, selectedIds = [] }) {
  const dispatch = useDispatch();

  const [exportType, setExportType] = useState("excel");
  const [exportName, setExportName] = useState("Threat_Report");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setError("");
      if (!exportName.trim()) setExportName("Threat_Report");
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
      thread_id: selectedIds,
      export_name: exportName.trim(),
      export_type: exportType,
    };

    setSending(true);
    try {
      // Call Redux thunk instead of fetch(apiUrl)
      const res = await dispatch(threatsExportApi(payload)).unwrap();

      const responseData = res?.data ?? res;

      let blob;
      let filename =
        `${exportName.trim().replace(/[^\w\-]+/g, "_")}.` +
        (exportType === "pdf" ? "pdf" : "xlsx");

      // 1JSON with base64 file data (like your old implementation)
      if (responseData.file_data || responseData?.data?.file_data) {
        const base64Data =
          responseData.file_data || responseData.data?.file_data;
        const fileNameFromApi =
          responseData.file_name || responseData.data?.file_name;

        if (!base64Data) {
          throw new Error("No file data received from server.");
        }
        if (fileNameFromApi) {
          filename = fileNameFromApi;
        }

        const byteCharacters = atob(base64Data);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);

        const mimeType =
          exportType === "pdf"
            ? "application/pdf"
            : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

        blob = new Blob([byteArray], { type: mimeType });
      } else {
        // Binary response (blob/arraybuffer) from Axios
        // e.g. threatsExportApi configured with responseType: "blob"
        if (responseData instanceof Blob) {
          blob = responseData;
        } else if (responseData instanceof ArrayBuffer) {
          const mimeType =
            exportType === "pdf"
              ? "application/pdf"
              : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
          blob = new Blob([responseData], { type: mimeType });
        } else {
          throw new Error("Unexpected export response format.");
        }
      }

      // Trigger download
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);

      onClose?.();
    } catch (e) {
      setError(e.message || "Failed to export.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h3 className="text-[15px] font-semibold">Export</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 grid place-items-center rounded hover:bg-gray-100"
            title="Close"
          >
            x
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-sm text-gray-600">
            Select the type you would like to export.
          </p>

          <div className="inline-flex items-center rounded-lg border overflow-hidden">
            <button
              onClick={() => setExportType("excel")}
              className={`px-4 py-2 text-sm flex items-center gap-2 transition-colors ${
                exportType === "excel"
                  ? "bg-[#EAF5FF] text-[#1E73D8]"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <span className="inline-grid place-items-center w-5 h-5 rounded bg-[#1E8E3E] text-white text-[11px] font-bold">
                X
              </span>
              Excel File
            </button>
            <button
              onClick={() => setExportType("pdf")}
              className={`px-4 py-2 text-sm flex items-center gap-2 border-l transition-colors ${
                exportType === "pdf"
                  ? "bg-[#FFEFF0] text-[#D12E2E]"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <span className="inline-grid place-items-center w-5 h-5 rounded bg-[#D12E2E] text-white text-[11px] font-bold">
                PDF
              </span>
              PDF File
            </button>
          </div>

          <div>
            <input
              type="text"
              placeholder="Name the selected file"
              value={exportName}
              onChange={(e) => setExportName(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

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
            className="w-full bg-[#2D67FF] text-white rounded-lg py-2.5 text-sm font-medium hover:bg-[#1a5bff] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
          >
            {sending ? "Preparing…" : "Download"}
          </button>
        </div>
      </div>
    </div>
  );
}
