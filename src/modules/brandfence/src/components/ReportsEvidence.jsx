import React from "react";
import { Download, Info } from "lucide-react";

const ReportsEvidence = () => {
  return (
    <div className="flex flex-col lg:flex-row justify-between gap-6 p-6 bg-gray-50">
      {/* LEFT – Recently Generated Reports */}
      <div className="flex-1 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold text-gray-900">Recently Generated Reports</h2>
            <Info className="w-4 h-4 text-blue-600" />
          </div>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            View Reports
          </button>
        </div>

        <p className="text-xs text-gray-500 mb-5">
          Download reports and evidence packages for review, compliance and takedown processes.
        </p>

        {/* Report Cards */}
        <div className="space-y-2">
          {[
            "Executive Summary Report",
            "Threat Correlation Report",
            "Evidence Bundle Report",
             "Executive Summary Report",
            "Threat Correlation Report",
            "Evidence Bundle Report",
          ].map((title, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg px-3 py-2 flex items-center justify-between bg-white hover:bg-gray-50 transition"
            >
              {/* Report title */}
              <span className="text-sm font-medium text-gray-900 truncate">
                {title}
              </span>

              {/* Version info */}
              <span className="text-xs text-gray-500">
                Latest: Aug 14, 2025
              </span>

              {/* Download button */}
              <button className="flex items-center gap-1 px-2 py-1 bg-blue-600 text-white text-xs font-medium rounded hover:bg-blue-700">
                <Download className="w-3 h-3" />
                Download
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT – AI Recommendations */}
      <div className="w-full lg:w-80 bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
  <h2
    className="text-sm font-semibold bg-gradient-to-r from-[#E157AF] to-[#1B59F8] bg-clip-text text-transparent"
  >
    AI Recommendations
  </h2>
  <Info className="w-4 h-4 text-[#1B59F8]" />
</div>


        <div className="space-y-3">
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-700 leading-snug">
              Prioritize phishing domains this week — spike of <strong>40%</strong> from same registrar.
            </p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-700 leading-snug">
              Focus on takedowns of <strong>fake social media profiles</strong> promoting <strong>bitcoin</strong> scams.
            </p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-700 leading-snug">
              Threat group <strong>AlphaSpider</strong> is using new domains — increased activity.
            </p>
          </div>

           <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-700 leading-snug">
              Focus on takedowns of <strong>fake social media profiles</strong> promoting <strong>bitcoin</strong> scams.
            </p>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-700 leading-snug">
              Threat group <strong>AlphaSpider</strong> is using new domains — increased activity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsEvidence;
