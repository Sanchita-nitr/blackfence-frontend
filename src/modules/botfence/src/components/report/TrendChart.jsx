import React from "react";

/**
 * TrendChart
 * Props:
 *  - activeTrendData: [{ time: string, total_requests: number }]
 *  - width: optional (default 760)
 *  - height: optional (default 400)
 *
 * This version clamps tooltips so they never overflow the left/right edges,
 * and prevents the tooltip from going above the chart top.
 */

const clamp = (num, min, max) => Math.min(Math.max(num, min), max);

const formatShort = (n) => {
  if (n == null) return "0";
  const num = Number(n);
  if (Number.isNaN(num)) return String(n);
  if (Math.abs(num) >= 1_000_000)
    return (num / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  if (Math.abs(num) >= 1_000) return (num / 1_000).toFixed(0) + "k";
  return num.toString();
};

const formatDate = (value) => {
  if (!value) return "";

  const d = new Date(value);

  // If backend sends dd/mm or dd-mm without year → fallback safely.
  if (isNaN(d.getTime())) {
    // Try manual parsing like "dd-mm-yy" or "dd/mm"
    const parts = value.replace(/\//g, "-").split("-");
    if (parts.length >= 3) {
      const [dd, mm, yy] = parts;
      return `${dd}-${mm}-${yy.slice(-2)}`;
    }
    return value; // fallback raw value
  }

  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yy = String(d.getFullYear()).slice(-2);

  return `${dd}-${mm}-${yy}`;
};

export default function TrendChart({
  activeTrendData = [],
  width = 760,
  height = 400,
}) {
  const pad = { top: 12, right: 24, bottom: 32, left: 36 }; // space for labels and left y-axis
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  const values = activeTrendData.map((d) => Number(d.total_requests || 0));
  const maxValue = values.length ? Math.max(...values) : 1;

  // compute points (in px)
  const points = activeTrendData.map((d, i) => {
    const x = pad.left + (i / Math.max(activeTrendData.length - 1, 1)) * innerW;
    const v = Number(d.total_requests || 0);
    const y = pad.top + (1 - v / Math.max(maxValue, 1)) * innerH;
    return { x, y, value: v, time: d.time };
  });

  // polyline & area path strings (handle zero/one points safely)
  const polylinePoints = points.length
    ? points.map((p) => `${p.x},${p.y}`).join(" ")
    : "";
  const areaPath =
    points.length > 1
      ? "M " +
        points.map((p) => `${p.x} ${p.y}`).join(" L ") +
        ` L ${pad.left + innerW} ${pad.top + innerH} L ${pad.left} ${
          pad.top + innerH
        } Z`
      : "";

  const labelFor = (v) => formatShort(v);
  const labelWidth = (text) => Math.max(34, text.length * 7 + 14); // rough tooltip width estimate

  return (
    <div className="p-3">
      <h2 className="font-semibold text-[#0D0D0D] mb-4 text-2xl">
        Bot Activity Trend
      </h2>

      <svg
        width="100%"
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="xMinYMin meet"
      >
        <defs>
          <linearGradient id="areaGradient" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#BFDBFE" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#BFDBFE" stopOpacity="0.06" />
          </linearGradient>

          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow
              dx="0"
              dy="2"
              stdDeviation="2"
              floodColor="#000"
              floodOpacity="0.08"
            />
          </filter>
        </defs>

        {/* horizontal guide lines (5 rows) */}
        {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
          const y = pad.top + t * innerH;
          return (
            <line
              key={i}
              x1={pad.left}
              x2={pad.left + innerW}
              y1={y}
              y2={y}
              stroke="#EEF2FF"
              strokeWidth={1}
            />
          );
        })}

        {/* area fill */}
        {areaPath ? (
          <path d={areaPath} fill="url(#areaGradient)" stroke="none" />
        ) : null}

        {/* dashed polyline */}
        {polylinePoints ? (
          <polyline
            points={polylinePoints}
            fill="none"
            stroke="#3B82F6"
            strokeWidth={2.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="8 6"
          />
        ) : null}

        {/* circles + tooltips */}
        {points.map((p, idx) => {
          const label = labelFor(p.value);
          const w = labelWidth(label);

          // Horizontal safe bounds for tooltip rectangle
          const minRectX = pad.left + 4;
          const maxRectX = pad.left + innerW - w - 4;

          // Default tooltip ideally centered above the point
          let rectX = p.x - w / 2;
          rectX = clamp(rectX, minRectX, maxRectX);

          // Vertical clamp so tooltip doesn't go above the top padding
          const desiredRectY = p.y - 34; // above the point
          const minRectY = pad.top + 4;
          // also avoid placing tooltip below the chart bottom if point is near bottom
          const maxRectY = pad.top + innerH - 22 - 4;
          const rectY = clamp(desiredRectY, minRectY, maxRectY);

          const textY = rectY + 15;

          return (
            <g key={idx}>
              {/* tooltip with subtle shadow */}
              <g filter="url(#shadow)">
                <rect
                  x={rectX}
                  y={rectY}
                  width={w}
                  height={22}
                  rx={10}
                  ry={10}
                  fill="#ffffff"
                />
              </g>

              {/* tooltip text */}
              <text
                x={rectX + w / 2}
                y={textY + 1}
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill="#111827"
                style={{ pointerEvents: "none" }}
              >
                {label}
              </text>

              {/* outer ring */}
              <circle
                cx={p.x}
                cy={p.y}
                r={6}
                fill="#ffffff"
                stroke="#3B82F6"
                strokeWidth="2"
              />
              {/* inner dot */}
            </g>
          );
        })}

        {/* x-axis labels */}
        {points.map((p, i) => (
          <text
            key={"time-" + i}
            x={p.x}
            y={pad.top + innerH + 20}
            textAnchor="middle"
            fontSize="12"
            fill="#5E5E5E"
          >
            {formatDate(p.time)}
          </text>
        ))}

        {/* y-axis simple labels */}
        <text x={4} y={pad.top + 8} fontSize="12" fill="#5E5E5E">
          {maxValue >= 1_000_000
            ? `${Math.round(maxValue / 1_000_000)}M`
            : `${Math.round(maxValue)}`}
        </text>
        <text x={4} y={pad.top + innerH / 2} fontSize="12" fill="#5E5E5E">
          {formatShort(Math.round(maxValue / 2))}
        </text>
        <text x={4} y={pad.top + innerH + 6} fontSize="12" fill="#5E5E5E">
          0
        </text>
      </svg>
    </div>
  );
}
