import React, { useEffect } from "react";
import { Sparkles } from "lucide-react";
import InfoTooltip from "../../../../../core/components/InfoTip";
import { useDispatch, useSelector } from "react-redux";
import { aiInsightsApi } from "../../../../../Store/Brandfence/API/DashboardSlice"

const AIInsightsPanel = () => {
  const dispatch = useDispatch();
  const { aiInsightsData, isLoading } = useSelector(
    (state) => state.OverviewDashboard
  );

  useEffect(() => {
    dispatch(aiInsightsApi("TELEKOMSEL"));
  }, []);

const insights = Array.isArray(aiInsightsData) && aiInsightsData.length > 0
  ? aiInsightsData[0].ai_insights
  : [];

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-[400px] mt-10 flex flex-col">
      <div className="flex items-center gap-2 mb-6 flex-shrink-0">
        <Sparkles className="w-5 h-5 text-purple-500" />
        <h2 className="text-sm font-semibold bg-gradient-to-r from-[#E157AF] to-[#1B59F8] bg-clip-text text-transparent">
          AI Insights Panel
        </h2>
        <InfoTooltip text="AI-powered insights highlighting critical patterns, recurring threats, and emerging risks." />
      </div>

      <div className="space-y-4 overflow-y-auto flex-1 pr-2">
        {isLoading && <p className="text-gray-500 text-sm">Loading...</p>}

        {insights.map((item, index) => (
          <div
            key={index}
            className="bg-gray-50 p-4 rounded border border-gray-200"
          >
            <p className="text-sm text-gray-700 leading-relaxed">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIInsightsPanel;
