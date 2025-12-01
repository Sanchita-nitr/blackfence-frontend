import React from 'react';
import { Sparkles } from 'lucide-react';
import InfoTooltip from '../../../../../core/components/InfoTip';

const AIInsightsPanel = () => {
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
        <div className="bg-gray-50 p-4 rounded border border-gray-200">
          <p className="text-sm text-gray-700 leading-relaxed">
            Recurring threat actor active across Telegram + Twitter, Phishing domains registered daily for past week
          </p>
        </div>

        <div className="bg-gray-50 p-4 rounded border border-gray-200">
          <p className="text-sm text-gray-700 leading-relaxed">
            8,560 corporate emails identified in new dark web credential dump — immediate password reset recommended
          </p>
        </div>

        <div className="bg-gray-50 p-4 rounded border border-gray-200">
          <p className="text-sm text-gray-700 leading-relaxed">
            Malware log (RedLine Stealer) contains 2 admin credentials from internal systems — high urgency
          </p>
        </div>

        <div className="bg-gray-50 p-4 rounded border border-gray-200">
          <p className="text-sm text-gray-700 leading-relaxed">
            New phishing campaign targeting employees with spoofed login pages — 47 domains registered in 24 hours
          </p>
        </div>

        <div className="bg-gray-50 p-4 rounded border border-gray-200">
          <p className="text-sm text-gray-700 leading-relaxed">
            Suspicious API key usage detected from unauthorized IP addresses — 15 failed authentication attempts
          </p>
        </div>

        <div className="bg-gray-50 p-4 rounded border border-gray-200">
          <p className="text-sm text-gray-700 leading-relaxed">
            Brand impersonation detected on 12 newly registered domains using similar naming patterns
          </p>
        </div>

        <div className="bg-gray-50 p-4 rounded border border-gray-200">
          <p className="text-sm text-gray-700 leading-relaxed">
            Executive names appearing in social engineering attacks — targeted spear phishing campaign identified
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIInsightsPanel;