// src/components/report/DonutChart.jsx
import React from "react";

/**
 * DonutChart
 * Props:
 *  - botRequests (number)
 *  - humanRequests (number)
 *  - size (number) optional, default 200
 *  - strokeWidth (number) optional, default 32
 */
const polarToCartesian = (cx, cy, r, angleDeg) => {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180.0;
  return {
    x: cx + r * Math.cos(angleRad),
    y: cy + r * Math.sin(angleRad),
  };
};

const describeArc = (cx, cy, r, startAngle, endAngle) => {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
};

export default function DonutChart({
  botRequests = 0,
  humanRequests = 0,
  size = 200,
  strokeWidth = 32,
}) {
  const b = Number(botRequests || 0);
  const h = Number(humanRequests || 0);
  const total = b + h;
  const botPct = total === 0 ? 0 : (b / total) * 100;
  const humanPct = total === 0 ? 0 : (h / total) * 100;

  // visual tuning
  const gapDeg = 12;
  const totalAvailableDeg = 360 - gapDeg;
  const botAngle = (botPct / 100) * totalAvailableDeg;
  const humanAngle = (humanPct / 100) * totalAvailableDeg;

  const cx = size / 2;
  const cy = size / 2;
  const r = (size - strokeWidth) / 2;

  // rotate start so gap sits near top-right
  const startBase = -80 + gapDeg / 2;
  const botStart = startBase;
  const botEnd = botStart + botAngle;
  const humanStart = botEnd + gapDeg;
  const humanEnd = humanStart + humanAngle;

  const labelRadius = r - strokeWidth / 2 - 6;
  const botMid = botStart + (botEnd - botStart) / 2;
  const humanMid = humanStart + (humanEnd - humanStart) / 2;
  const botLabelPos = polarToCartesian(cx, cy, labelRadius, botMid);
  const humanLabelPos = polarToCartesian(cx, cy, labelRadius, humanMid);

  const formatNumber = (n) =>
    Number.isFinite(n) ? n.toLocaleString() : String(n || 0);

  return (
    <div className="bg-[#EEF0F2] rounded-lg p-6 flex flex-col items-center">
      <h3 className="font-semibold text-[#0D0D0D] mb-3 text-xl">
        Bot vs Human Traffic
      </h3>

      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          {/* background ring */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            stroke="#F3F4F6"
            strokeWidth={strokeWidth}
            fill="none"
          />

          {/* Bot arc (pink) */}
          <path
            d={describeArc(cx, cy, r, botStart, botEnd)}
            stroke="#FF718B"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            fill="none"
          />

          {/* Human arc (green) */}
          <path
            d={describeArc(cx, cy, r, humanStart, humanEnd)}
            stroke="#72CD71"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            fill="none"
          />

          {/* inner donut hole */}
          {/* <circle cx={cx} cy={cy} r={r - strokeWidth * 0.9} fill="#ffffff" /> */}

          {/* center total */}
          <text
            x={cx}
            y={cy - 4}
            textAnchor="middle"
            style={{ fontSize: "20px", fontWeight: 800 }}
            className="fill-[#0B1220]"
          >
            {formatNumber(total)}
          </text>
          <text
            x={cx}
            y={cy + 14}
            textAnchor="middle"
            style={{ fontSize: "11px" }}
            className="fill-[#6B7280]"
          >
            Total
          </text>

          {/* percent labels */}
          <text
            x={botLabelPos.x}
            y={botLabelPos.y}
            textAnchor="middle"
            style={{ fontSize: "11px", fontWeight: 700 }}
            className="fill-white"
            dominantBaseline="central"
          >
            {/* {Math.round(botPct)}% */}
          </text>

          <text
            x={humanLabelPos.x}
            y={humanLabelPos.y}
            textAnchor="middle"
            style={{ fontSize: "11px", fontWeight: 700 }}
            className="fill-white"
            dominantBaseline="central"
          >
            {/* {Math.round(humanPct)}% */}
          </text>
        </svg>
      </div>

      {/* legend */}
      <div className="w-full mt-4">
        <div className="flex items-center justify-start gap-8">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-[#FF718B]" />
            <div className="text-sm text-gray-700">
              <span>Bot:&nbsp;</span>
              <span className="font-semibold">{formatNumber(b)}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-sm bg-[#72CD71]" />
            <div className="text-sm text-gray-700">
              <span>Human:&nbsp;</span>
              <span className="font-semibold">{formatNumber(h)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
