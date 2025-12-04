import React from "react";
import LineChart from "../../assets/LineChart.svg";
import DonutChart from "./DonutReport";
import TrendChart from "./TrendChart";

const formatNumber = (v) => {
  if (v == null) return "0";
  if (typeof v === "string") return v;
  const n = Number(v);
  if (Number.isNaN(n)) return String(v);
  if (Math.abs(n) >= 1_000_000) return (n / 1_000_000).toFixed(2) + " M";
  return n.toLocaleString();
};

const OverviewPage = ({
  overview = [],
  activeTrendData = [],
  botTrafficData = {},
}) => {
  const stats = overview[0] || {};

  return (
    <div className="flex items-start justify-center py-8">
      {/* page card */}
      <div className="page w-[794px] bg-white rounded-lg border shadow-md flex flex-col mb-10 overflow-hidden">
        {/* small blue square top-left like reference */}

        <div className="ml-8">
          <span className="w-8 h-8 inline-block bg-[#456CA5] rounded-sm" />
        </div>

        <div className="p-8 space-y-8">
          <div className="grid grid-cols-2 gap-6 items-start">
            {/* LEFT: Overview */}
            <div className="">
              <h2 className="font-semibold text-[#0D0D0D] mb-3 text-2xl">
                Botfence Overview
              </h2>

              <div className="bg-[#F3F7FB] rounded-md p-3 text-[11px] mb-4 border border-[#D7E9FF]">
                <p className="font-semibold mb-1 text-[#002862]">
                  Executive Summary
                </p>
                <p className="text-[#1B1B1B] leading-snug">
                  Our real-time bot defense system blocked{" "}
                  <strong>{formatNumber(stats.bot_ips_blocked)}</strong>{" "}
                  malicious Bot IPs that attempted{" "}
                  <strong>
                    {formatNumber(stats.malicious_requests_blocked)}
                  </strong>{" "}
                  fraudulent requests to VFS Global web applications in the past
                  15 days.
                </p>
              </div>

              {/* 2x2 stats card (white with inner dividers) */}
              <div className="rounded-md overflow-hidden border bg-white shadow-sm">
                <div className="grid grid-cols-2 text-sm">
                  {/* CARD 1 */}
                  <div className="p-4 border-gray-100">
                    <div className="flex items-start justify-between">
                      <p className="text-xl font-semibold">
                        {formatNumber(stats.bot_ips_blocked)}
                      </p>
                      <img
                        src={LineChart}
                        alt="line"
                        className="w-16 h-6 object-contain"
                      />
                    </div>
                    <p className="text-[11px] text-gray-500 mt-2">
                      Bot IPs Blocked
                    </p>
                  </div>

                  {/* CARD 2 */}
                  <div className="p-4 border-l border-gray-100">
                    <div className="flex items-start justify-between">
                      <p className="text-xl font-semibold">
                        {formatNumber(stats.malicious_requests_blocked)}
                      </p>
                      <img
                        src={LineChart}
                        alt="line"
                        className="w-16 h-6 object-contain"
                      />
                    </div>
                    <p className="text-[11px] text-gray-500 mt-2">
                      Malicious Requests Blocked
                    </p>
                  </div>

                  {/* CARD 3 */}
                  <div className="p-4 border-t border-gray-100">
                    <div className="flex items-start justify-between">
                      <p className="text-xl font-semibold">
                        {formatNumber(stats.total_traffic_processed)}
                      </p>
                      <img
                        src={LineChart}
                        alt="line"
                        className="w-16 h-6 object-contain"
                      />
                    </div>
                    <p className="text-[11px] text-gray-500 mt-2">
                      Total Traffic Processed
                    </p>
                  </div>

                  {/* CARD 4 */}
                  <div className="p-4 border-l border-t border-gray-100">
                    <div className="flex items-start justify-between">
                      <p className="text-xl font-semibold">
                        {stats.blocking_effectiveness_percent ?? "0%"}
                      </p>
                      <img
                        src={LineChart}
                        alt="line"
                        className="w-16 h-6 object-contain"
                      />
                    </div>
                    <p className="text-[11px] text-gray-500 mt-2">
                      Blocking Effectiveness
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Donut */}
            <div className="flex items-start justify-center">
              <DonutChart
                botRequests={botTrafficData.bot_requests}
                humanRequests={botTrafficData.organic_requests}
                size={200}
                strokeWidth={32}
              />
            </div>
          </div>

          {/* Trend (full width) */}
          <div>
            <TrendChart activeTrendData={activeTrendData} />
          </div>
        </div>

        {/* footer */}
        <div className="flex justify-between items-center text-[10px] px-8 py-4">
          <span className="text-[#515151] text-sm font-medium">
            Confidential
          </span>
          <span className="text-[#282828] text-lg font-semibold">Page: 01</span>
        </div>
      </div>
    </div>
  );
};

export default OverviewPage;
