import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import InfoTooltip from "../../../../../core/components/InfoTip";

const PIE_COLORS = [
  "#3B82F6", "#93C5FD", "#FDE68A", "#86EFAC",
  "#34D399", "#FCA5A5", "#F97316",
];

const ThreatLandscapePieChart = ({ data = [] }) => {
  return (
    <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 w-full h-full flex flex-col overflow-hidden">
     <div className="flex items-center gap-2 mb-4 flex-shrink-0">
  <h3 className="text-sm font-semibold text-gray-700 m-0">
    Threats by Category
  </h3>
  <InfoTooltip text="Breakdown of critical threats detected across monitored platforms and sources." />
</div>

      {data.length === 0 ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-center text-gray-500 text-sm">No data available</p>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-start flex-1 min-h-0 gap-4">
          <div className="flex-shrink-0 w-full" style={{ height: "200px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  outerRadius="85%"
                  dataKey="count"
                  nameKey="category"
                  strokeWidth={0}
                >
                  {data.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-col gap-2 w-full overflow-y-auto px-2">
            {data.map((entry, i) => (
              <div key={entry.category} className="flex items-center gap-2 flex-shrink-0">
                <div
                  className="w-4 h-3 rounded-md flex-shrink-0"
                  style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }}
                />
                <span className="text-xs text-gray-700 flex-1 truncate">
                  {entry.category}
                </span>
                <span className="text-xs font-semibold text-gray-900 flex-shrink-0">
                  {entry.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ThreatLandscapePieChart;