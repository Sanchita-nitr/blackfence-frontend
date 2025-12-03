import React from "react";

const OverviewPage = ({ overview, activeTrendData, botTrafficData }) => {
  const maxValue = Math.max(
    ...activeTrendData.map((p) => p.total_requests || 1)
  );

  return (
    <div className="page w-[794px] h-[1123px] bg-white mx-auto shadow-md flex flex-col mb-10">
      <div className="flex-1 p-8 space-y-8">
        <div className="grid grid-cols-2 gap-6">
          {/* Overview */}
          <div className="bg-[#F3F3F3] border rounded-lg p-5 shadow-sm">
            <h2 className="font-semibold text-[#0D0D0D] mb-3">
              Botfence Overview
            </h2>

            <div className="bg-gray-100 rounded-md p-3 text-[11px] mb-4">
              <p className="font-semibold mb-1">Executive Summary</p>
              <p className="text-gray-700 leading-snug">
                Our real-time bot defense system blocked 10,910 malicious Bot
                IPs that attempted 48.26 million fraudulent requests to VFS
                Global web applications in the past 15 days.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              {/* Card 1 */}
              <div className="border rounded-md p-3 flex flex-col justify-between">
                <p className="text-[11px] text-gray-500">Bot IPs Blocked</p>
                <p className="text-xl font-semibold mt-1">
                  {overview[0]?.bot_ips_blocked || 0}
                </p>
                <div className="mt-2 h-6 w-full rounded bg-gradient-to-r from-blue-200 to-blue-400" />
              </div>

              {/* Card 2 */}
              <div className="border rounded-md p-3 flex flex-col justify-between">
                <p className="text-[11px] text-gray-500">
                  Malicious Requests Blocked
                </p>
                <p className="text-xl font-semibold mt-1">
                  {overview[0]?.malicious_requests_blocked || 0}
                </p>
                <div className="mt-2 h-6 w-full rounded bg-gradient-to-r from-blue-200 to-blue-400" />
              </div>

              {/* Card 3 */}
              <div className="border rounded-md p-3 flex flex-col justify-between">
                <p className="text-[11px] text-gray-500">
                  Total Traffic Processed
                </p>
                <p className="text-xl font-semibold mt-1">
                  {overview[0]?.total_traffic_processed || 0}
                </p>
                <div className="mt-2 h-6 w-full rounded bg-gradient-to-r from-blue-200 to-blue-400" />
              </div>

              {/* Card 4 */}
              <div className="border rounded-md p-3 flex flex-col justify-between">
                <p className="text-[11px] text-gray-500">
                  Blocking Effectiveness
                </p>
                <p className="text-xl font-semibold mt-1">
                  {overview[0]?.blocking_effectiveness_percent || "0%"}
                </p>
                <div className="mt-2 h-6 w-full rounded bg-gradient-to-r from-blue-200 to-blue-400" />
              </div>
            </div>
          </div>

          {/* Donut */}
          <div className="bg-[#EAECEF] border rounded-lg p-5 shadow-sm flex flex-col items-center">
            <h2 className="font-semibold text-gray-800 mb-3">
              Bot vs Human Traffic
            </h2>

            <div className="relative w-40 h-40 my-4">
              <div className="absolute inset-0 rounded-full border-[18px] border-green-400" />
              <div
                className="absolute inset-0 rounded-full border-[18px] border-pink-400"
                style={{ clipPath: "polygon(0 0, 50% 0, 50% 100%, 0 100%)" }}
              />
              <div className="absolute inset-6  flex flex-col items-center justify-center text-xs">
                <p className="text-[10px] text-gray-400">Total</p>
                <p className="text-lg font-semibold">
                  {botTrafficData.total_requests.toLocaleString()}
                </p>
              </div>
              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full text-xs">
                <p className="text-[#FF718B] font-semibold">
                  {botTrafficData.bot_percentage}%
                </p>
              </div>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full text-xs">
                <p className="text-[#72CD71] font-semibold">
                  {botTrafficData.organic_percentage}%
                </p>
              </div>
            </div>

            <div className="flex gap-4 text-xs mt-2">
              <div className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-sm bg-[#FF718B]" />
                <span>Bot: {botTrafficData.bot_requests.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="w-3 h-3 rounded-sm bg-[#72CD71]" />
                <span>
                  Human: {botTrafficData.organic_requests.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Trend */}
        <div className="bg-white border rounded-lg p-5 shadow-sm">
          <h2 className="font-semibold text-[#0D0D0D] mb-4">
            Bot Activity Trend
          </h2>

          <div className="h-56 flex flex-col justify-between">
            <svg className="w-full h-40">
              <polyline
                fill="none"
                stroke="#3B82F6"
                strokeWidth="2"
                points={activeTrendData
                  .map((point, idx) => {
                    const x =
                      (idx / Math.max(activeTrendData.length - 1, 1)) * 100;
                    const y = 100 - (point.total_requests / maxValue) * 90;
                    return `${x},${y}`;
                  })
                  .join(" ")}
              />
              {activeTrendData.map((point, idx) => {
                const x = (idx / Math.max(activeTrendData.length - 1, 1)) * 100;
                const y = 100 - (point.total_requests / maxValue) * 90;
                return (
                  <g key={point.time}>
                    <circle cx={`${x}%`} cy={`${y}%`} r="3" fill="#3B82F6" />
                  </g>
                );
              })}
            </svg>

            <div className="flex justify-between text-[10px] text-gray-500 mt-2">
              {activeTrendData.map((point) => (
                <span key={point.time}>{point.time}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center text-[10px] px-8 py-4">
        <span className="text-[#515151] text-sm font-medium">Confidential</span>
        <span className="text-[#282828] text-lg font-semibold">Page: 01</span>
      </div>
    </div>
  );
};

export default OverviewPage;
