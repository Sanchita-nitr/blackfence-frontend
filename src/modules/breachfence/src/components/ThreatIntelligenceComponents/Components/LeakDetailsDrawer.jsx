import React from "react";
import { AlertTriangle, ArrowLeft, ChevronRight } from "lucide-react";
import DownloadIcon from "../Assests/DownloadIcon.svg";
import ListIcon from "../Assests/ListIcon.svg";
import NotifyIcon from "../Assests/NotifyIcon.svg";
import TickIcon from "../Assests/TickIcon.svg";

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

export function LeakDetailsDrawer({ leak, onClose }) {
  if (!leak) return null;

  const affectedEmail = leak.emails?.[0] || "N/A";
  const status = leak.status || "Pending";
  const threatDate = leak.created ? formatDate(leak.created) : "N/A";
  const threatType = "Malware / Credential Exfiltration";
  const threatDomain = "phishing.domainlogin";
  const maliciousUrl = "https://phishing.domainlogin-starkenterprises.com";

  const actionIcons = [
    { src: NotifyIcon, alt: "Notify", title: "Notify" },
    { src: ListIcon, alt: "List", title: "Add to List" },
    { src: TickIcon, alt: "Tick", title: "Mark as Resolved" },
    { src: DownloadIcon, alt: "Download", title: "Download Report" },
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
      <span className="text-blue-600 bg-blue-50 px-2 py-0.5 rounded inline-block">
        {threatDomain}
      </span>,
    ],
    [
      "Malicious URL :",
      <a
        href={maliciousUrl}
        className="text-blue-600 bg-blue-50 px-2 py-0.5 rounded inline-block max-w-[290px] truncate"
        target="_blank"
        rel="noopener noreferrer"
      >
        {maliciousUrl}
      </a>,
    ],
  ];

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-end z-50">
      <div className="relative w-[687px] bg-white h-full overflow-y-auto shadow-2xl p-6 animate-slide-in rounded-l-2xl">
        {/* === Left side close arrow === */}
        <button
          onClick={onClose}
          className="absolute left-[-18px] top-1/2 transform -translate-y-1/2 bg-white border border-gray-200 rounded-full shadow-md p-2 hover:bg-gray-50"
          title="Close"
        >
          {/* Lighter gray text for the arrow */}
          <ArrowLeft className="w-5 h-5 text-gray-500" />
        </button>

        {/* === Header section === */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[15px] font-medium text-gray-800">
            Affected email:{" "}
            <span className="font-semibold text-blue-700">{affectedEmail}</span>
          </h2>

          {/* === Action Icons - Fixed styling to match the circular buttons === */}
          <div className="flex items-center gap-2">
            {actionIcons.map(({ src, alt, title }) => (
              <button key={title} title={title} className="">
                <img src={src} alt={alt} className="" />
              </button>
            ))}
          </div>
        </div>

        {/* === Description card === */}
        <div className="bg-gray-50 rounded-lg p-4 mb-4 border border-gray-100">
          <h3 className="text-sm font-semibold text-gray-800 mb-1">
            Description
          </h3>
          <p className="text-sm text-gray-700 leading-relaxed">
            This email address was found in a high-risk leak tied to a known
            Phishing/Credential Harvesting Domain. Threat actors intend to use
            this data for Account Takeover (ATO) and Spear Phishing.
          </p>
        </div>

        {/* === Mandatory Action card - Fixed alignment and structure === */}
        <div className="bg-red-50 border border-red-100 rounded-lg p-4 mb-5">
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <div>
              {" "}
              <h3 className="text-sm font-semibold text-red-700 mb-1">
                Mandatory Action
              </h3>
              <p className="text-sm text-red-700 leading-relaxed">
                Immediately reset your password for this email (must be unique)
                and validate/enable Multi-Factor Authentication (MFA). Review
                mail forwarding rules for unauthorized changes.
              </p>
            </div>
          </div>
        </div>

        {/* === Status / Priority / Action Due - Fixed alignment and priority tag === */}
        <div className="grid grid-cols-3 text-center text-sm mb-5 border border-gray-100 rounded-lg py-3">
          <div className="flex flex-col gap-1 items-center">
            <p className="text-gray-500">Status</p>
            <p className="font-medium capitalize">{status}</p>
          </div>
          <div className="flex flex-col gap-1 items-center">
            <p className="text-gray-500">Priority</p>
            <span className="inline-block bg-red-600 text-white px-2 py-0.5 rounded text-xs font-semibold">
              Critical
            </span>
          </div>
          <div className="flex flex-col gap-1 items-center">
            <p className="text-gray-500">Action Due</p>
            <span className="text-red-600 font-semibold">
              {leak.action_due || "Today"}
            </span>
          </div>
        </div>

        {/* === Metadata Section - Fixed alignment, separators, and dynamic mapping === */}
        <div className="text-sm space-y-3">
          {metadataItems.map(([label, value], idx) => (
            <div
              key={idx}
              className={`flex justify-between items-start py-1.5 ${
                idx < metadataItems.length - 1 ? "border-b border-gray-100" : ""
              }`}
            >
              <span className="text-gray-500 basis-1/3 flex-shrink-0">
                {label}
              </span>
              <span className="text-gray-800 text-right max-w-[66%] break-words">
                {value}
              </span>
            </div>
          ))}

          {/* View More Metadata Button */}
          <button className="flex items-center justify-between w-full mt-5 text-blue-600 font-medium border-t border-gray-100 pt-3 hover:text-blue-800 transition">
            <span>View More Metadata</span>
            <ChevronRight className="w-4 h-4" />{" "}
          </button>
        </div>
      </div>
    </div>
  );
}
