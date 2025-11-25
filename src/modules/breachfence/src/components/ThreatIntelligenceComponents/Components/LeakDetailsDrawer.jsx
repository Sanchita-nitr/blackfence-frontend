import React from "react";
import { AlertTriangle, ArrowLeft, ChevronRight } from "lucide-react";
import DownloadIcon from "../Assests/DownloadIcon.svg";
import ListIcon from "../Assests/ListIcon.svg";
import NotifyIcon from "../Assests/NotifyIcon.svg";
import TickIcon from "../Assests/TickIcon.svg";
import { useDispatch } from "react-redux";
import { threatsExportApi } from "../../../../../../Store/Breachfence/BreachThreatsSlice";

const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "N/A";

    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    })
      .format(date)
      .replace(",", "");
  } catch (error) {
    return "N/A";
  }
};

const severityColor = {
  CRITICAL: "bg-[#FF718B] text-white",
  HIGH: "bg-[#FCB5C3] text-black",
  MEDIUM: "bg-[#F5C710] text-black",
  LOW: "bg-[#7FE47E] text-black",
};

export function LeakDetailsDrawer({ leak, onClose }) {
  // console.log(leak, "leak");

  if (!leak) return null;
  const dispatch = useDispatch();

  const handleDownload = async (id) => {
    try {
      const res = await dispatch(threatsExportApi({ ids: [id] })).unwrap();

      const payload = res?.data ?? res;
      const fileString = payload?.data;

      if (!fileString) throw new Error("No file data received");

      // Convert binary string → Uint8Array
      const byteArray = new Uint8Array(fileString.length);
      for (let i = 0; i < fileString.length; i++) {
        byteArray[i] = fileString.charCodeAt(i) & 0xff;
      }

      const blob = new Blob([byteArray], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `leak-${id}.xlsx`;
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
      alert("Failed to download report.");
    }
  };

  const affectedEmail = leak.emails?.[0] || "N/A";
  const status = leak.status || "Pending";
  const severity = (leak.severity || "CRITICAL").toUpperCase();
  const threatDate = leak.created ? formatDate(leak.created) : "N/A";
  // const threatType = "Malware / Credential Exfiltration";
  const threatType =
    (leak.leak_name || "N/A") + "/" + (leak.leak_type || "N/A");
  const threatDomain = leak.entityValue || "N/A";
  const maliciousUrl = "https://phishing.domainlogin-starkenterprises.com";

  const actionIcons = [
    // { src: NotifyIcon, alt: "Notify", title: "Notify" },
    // { src: ListIcon, alt: "List", title: "Add to List" },
    // { src: TickIcon, alt: "Tick", title: "Mark as Resolved" },
    {
      src: DownloadIcon,
      alt: "Download",
      title: "Download Report",
      onClick: () => handleDownload(leak.id),
    },
  ];

  const metadataItems = [
    ["Identity Compromised :", affectedEmail],
    ["Threat Name / Type :", threatType],
    ["Detection Date :", threatDate],
    [
      "Exfiltration Date :",
      <>
        {threatDate}{" "}
        <span className="text-gray-400 italic">
          (Theft was instantaneous upon compromise)
        </span>
      </>,
    ],
    [
      "Threat Domain :",
      <span className="text-[#000000] bg-[#ECF4FF] px-2 py-0.5 rounded inline-block">
        {threatDomain}
      </span>,
    ],
    [
      "Malicious URL :",
      <a
        href={maliciousUrl}
        className="text-[#000000] bg-[#ECF4FF] px-2 py-0.5 rounded inline-block max-w-[290px] truncate"
        target="_blank"
        rel="noopener noreferrer"
      >
        {maliciousUrl}
      </a>,
    ],
  ];

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-end z-50">
      <div className="relative w-[45vw] bg-white h-full overflow-y-auto shadow-2xl p-10 animate-slide-in rounded-l-2xl">
        {/* === Left side close arrow === */}
        <button
          onClick={onClose}
          className="absolute left-[-2px] top-1/2 transform -translate-y-1/2 bg-white border border-gray-200 rounded-full shadow-md p-2 hover:bg-gray-50"
          title="Close"
        >
          {/* Lighter gray text for the arrow */}
          <ArrowLeft className="w-5 h-5 text-gray-500" />
        </button>

        {/* === Header section === */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[15px] font-medium text-[#6B6B6B]">
            Affected email:{" "}
            <span className="font-bold text-[#000000]">{affectedEmail}</span>
          </h2>

          {/* === Action Icons - Fixed styling to match the circular buttons === */}
          <div className="flex items-center gap-2">
            {actionIcons.map(({ src, alt, title, onClick }) => (
              <button key={title} title={title} onClick={onClick} className="">
                <img src={src} alt={alt} className="" />
              </button>
            ))}
          </div>
        </div>

        {/* === Description card === */}
        <div className="bg-[#F5F5F5] rounded-lg p-4 mb-4 border border-[#E4E4E4]">
          <h3 className="text-sm font-semibold text-[#6B6B6B] mb-1">
            Description
          </h3>
          <p className="text-sm text-[#000000] leading-relaxed">
            {leak.description ||
              `This email address was found in a high-risk leak tied to a known
            Phishing/Credential Harvesting Domain. Threat actors intend to use
            this data for Account Takeover (ATO) and Spear Phishing.`}
          </p>
        </div>

        {/* === Mandatory Action card - Fixed alignment and structure === */}
        <div className="bg-[#F5F5F5] border border-[#E4E4E4] rounded-lg p-4 mb-5">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-[#6B6B6B]" />
            <h3 className="text-sm font-medium text-[#6B6B6B]">
              Mandatory Action
            </h3>
          </div>
          <p className="text-sm text-[#000000] leading-relaxed">
            {leak.mandatory_action ||
              `Immediately reset your password for this email (must be unique) and
            validate/enable Multi-Factor Authentication (MFA). Review mail
            forwarding rules for unauthorized changes.`}
          </p>
        </div>

        {/* === Status Table === */}
        <div className="text-sm mb-5 border border-[#E4E4E4] rounded-lg">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F5F5F5] text-[#6B6B6B] text-left">
                <th className="font-medium py-2 px-3">Status</th>
                <th className="font-medium py-2 px-3">Priority</th>
                <th className="font-medium py-2 px-3">Action Due</th>
              </tr>
            </thead>
            <tbody>
              <tr className="text-black border-t border-[#E4E4E4]">
                <td className="py-2 px-3 capitalize">{status}</td>
                <td className="py-2 px-3">
                  <span
                    className={`inline-block px-3 py-1 rounded text-xs font-semibold ${
                      severityColor[severity] || severityColor.CRITICAL
                    }`}
                  >
                    {severity}
                  </span>
                </td>
                <td className="py-2 px-3 text-[#C00000] font-semibold">
                  Today
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* === Metadata Section - Fixed alignment, separators, and dynamic mapping === */}
        <div className="text-sm space-y-3">
          {metadataItems.map(([label, value], idx) => (
            <div
              key={idx}
              className={`flex justify-between items-start py-1.5 ${
                idx < metadataItems.length - 1 ? "" : ""
              }`}
            >
              <span className="text-[#6B6B6B] basis-1/3 flex-shrink-0">
                {label}
              </span>
              <span className="text-[#000000] text-right max-w-[66%] break-words">
                {value}
              </span>
            </div>
          ))}

          {/* View More Metadata Button */}
          {/* <button className="flex items-center justify-between w-full mt-5 text-[#1B1B1B] border-b border-[#E4E4E4] pt-3  transition">
            <span>View More Metadata</span>
            <ChevronRight className="w-4 h-4" />{" "}
          </button> */}
        </div>
      </div>
    </div>
  );
}
