// src/components/AIInsightsPanel.jsx
const AIInsightsPanel = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 h-[400px] mt-10 overflow-y-auto">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-purple-500 text-lg">✨</span>
        <h2 className="text-sm font-semibold bg-gradient-to-r from-[#E157AF] to-[#1B59F8] bg-clip-text text-transparent">AI Insights Panel</h2>
        <div className="w-4 h-4 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">
          i
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="bg-gray-50 p-4 rounded border border-gray-200">
          <p className="text-sm text-gray-700 leading-relaxed">
            Recurring threat actor active across Telegram + Twitter, Phishing domains registered daily for past week
          </p>
        </div>
        
        <div className="bg-gray-50 p-4 rounded border border-gray-200">
          <p className="text-sm text-gray-700 leading-relaxed">
            Recurring threat actor active across Telegram + Twitter, Phishing domains registered daily for past week
          </p>
        </div>
        
        <div className="bg-gray-50 p-4 rounded border border-gray-200">
          <p className="text-sm text-gray-700 leading-relaxed">
            Recurring threat actor active across Telegram + Twitter, Phishing domains registered daily for past week
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIInsightsPanel;