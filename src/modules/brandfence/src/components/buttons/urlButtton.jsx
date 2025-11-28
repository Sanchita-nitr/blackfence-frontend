import { useState } from "react";

export default function UrlButton({ url }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!url) return;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000); // reset after 1s
  };

  return (
    <div className="mt-1 inline-flex items-center gap-2 px-3 py-1.5 border border-[#1E64C8] rounded-full">
      
      {/* Globe icon */}
      <svg
        className="w-4 h-4 text-[#1E64C8]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20" />
      </svg>

      {/* Open button */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#1E64C8] font-medium text-sm hover:underline"
      >
        Open
      </a>

      {/* COPY BUTTON */}
      <button
        onClick={handleCopy}
        className={`p-1 rounded transition-all duration-200 ${
          copied ? "bg-green-100" : "hover:bg-blue-50"
        }`}
        title="Copy link"
      >
        {copied ? (
          // success check icon
          <svg
            className="w-4 h-4 text-green-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          // normal copy icon
          <svg
            className="w-4 h-4 text-[#1E64C8]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
          </svg>
        )}
      </button>
    </div>
  );
}
