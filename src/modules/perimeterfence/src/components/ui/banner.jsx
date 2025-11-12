
import React from 'react';

export const HeatMapInfo = () => {
  return (
    <div className="flex">
      <div className="relative mt-32 -ml-52">
         <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-5 bg-white transform rotate-45 border-l border-t border-gray-200 rounded-tl-sm"></div>
          <div className="relative bg-white rounded-xl shadow-lg px-5 py-3.5 w-[420px]">
          <p className="text-gray-900 text-sm leading-snug">
            Stacked bar chart showing vendor threat counts by severity, <br/>with darker colors indicating higher threat levels.
          </p>
        </div>
      </div>
    </div>
  );
};

export const RiskiestVendorInfo = () => {
  return (
    <div className="flex">
      <div className="relative mt-32 -ml-44">
         <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-5 bg-white transform rotate-45 border-l border-t border-gray-200 rounded-tl-sm"></div>
          <div className="relative bg-white rounded-xl shadow-lg px-5 py-3.5 w-[320px]">
          <p className="text-gray-900 text-sm leading-snug">
        The 5 riskiest vendors based on threats, critical leaks, and trend over the last 7 days.
          </p>
        </div>
      </div>
    </div>
  );
};

export const DistributionChartsInfo = () => {
    return (
    <div className="flex">
      <div className="relative mt-32 -ml-52">
         <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-5 bg-white transform rotate-45 border-l border-t border-gray-200 rounded-tl-sm"></div>
          <div className="relative bg-white rounded-xl shadow-lg px-5 py-3.5 w-[400px]">
          <p className="text-gray-900 text-sm leading-snug">
             Quickly see the ratio of high-severity threats and how vendors are affected across different threat types.
          </p>
        </div>
      </div>
    </div>
  );
}


export const AIinsightsInfo = () =>{
    return (
    <div className="flex">
      <div className="relative mt-32 -ml-44">
         <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-5 bg-white transform rotate-45 border-l border-t border-gray-200 rounded-tl-sm"></div>
          <div className="relative bg-white rounded-xl shadow-lg px-5 py-3.5 w-[350px]">
          <p className="text-gray-900 text-sm leading-snug">
              AI alerts summarising the most critical patterns and trends.
          </p>
        </div>
      </div>
    </div>
  );
}


export const VendorDirectoryInfo = () => {
  return (
      <div className="flex">
      <div className="relative mt-28 -ml-[265px]">
         <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-5 bg-white transform rotate-45 border-l border-t border-gray-200 rounded-tl-sm"></div>
          <div className="relative bg-white rounded-xl shadow-lg px-5 py-3.5 w-[500px]">
          <p className="text-gray-900 text-sm leading-snug">
           Directory view for analysts to monitor all vendors, filter by industry/risk, and drill down into specific threat data
          </p>
        </div>
      </div>
    </div>
  );
};


export const ThreatInboxInfo= () =>{
    return (
     <div className="flex">
      <div className="relative mt-32 -ml-[265px]">
         <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-5 bg-white transform rotate-45 border-l border-t border-gray-200 rounded-tl-sm"></div>
          <div className="relative bg-white rounded-xl shadow-lg px-5 py-3.5 w-[500px]">
          <p className="text-gray-900 text-sm leading-snug">
            Your unified threat inbox: a real-time, triaged list of all threats across all vendors with quick actions and AI correlation.
          </p>
        </div>
      </div>
    </div>
  );
}