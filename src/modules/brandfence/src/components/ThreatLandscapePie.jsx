import React, { useState, useEffect } from "react";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis
} from "recharts";
import PeriodDropdown from "../../../../core/components/PeriodDropdown";
import InfoTooltip from "../../../../core/components/InfoTip";
import { VITE_REACT_URL } from "../../../../../config.js";

const API_URL = VITE_REACT_URL
const PIE_COLORS = ['#3B82F6', '#93C5FD', '#FDE68A', '#86EFAC', '#34D399', '#FCA5A5', '#F97316'];

/* ---------- PIE CHART ---------- */
const ThreatLandscapePie = ({ data }) => (
  <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
    <h3 className="text-sm font-semibold text-gray-700 mb-4">Threats by Category
     <span className="ml-3"><InfoTooltip text="Breakdown of critical threats detected across monitored platforms and sources." /></span></h3>
    <div className="flex items-center justify-center gap-8">
      <ResponsiveContainer width={240} height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%" cy="50%"
            outerRadius={100}
            dataKey="count"
            nameKey="category"
            strokeWidth={0}
          >
            {data.map((_, i) => (
              <Cell key={`cell-${i}`} fill={PIE_COLORS[i % PIE_COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>

      <div className="flex flex-col gap-3">
        {data.map((entry, i) => (
          <div key={entry.category} className="flex items-center gap-3">
            <div
              className="w-5 h-3 rounded-md flex-shrink-0"
              style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }}
            />
            <span className="text-sm text-gray-700 flex-1">{entry.category}</span>
            <span className="text-sm font-semibold text-gray-900">{entry.count}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* ---------- HORIZONTAL STACKED BAR ---------- */
/* ---------- CARD-BASED SOURCE PLATFORM ---------- */
// src/components/ThreatSourceBar.jsx
// import React from 'react';
// import InfoTooltip from '../../../../core/components/InfoTip';

// Map platform names to logo filenames (case-insensitive)


// src/components/ThreatSourceBar.jsx
import twitterLogo from '../../../../assets/twitter.png';
import instagramLogo from '../../../../assets/Instagram.png';
import FbLogo from '../../../../assets/FBS.png';
// import documentLogo from '../../../../assets/document.png';
import adsLogo from '../../../../assets/ads.png';
import apkLogo from '../../../../assets/apks.png';
// import urlLogo from '../../../../assets/url.png';
// import domainLogo from '../../../../assets/domain.png';
// import financialLogo from '../../../../assets/financial.png';
// import scribdLogo from '../../../../assets/scribd.png';

// Map platform → direct logo path
const platformLogoMap = {
  twitter: twitterLogo,
  'twitter/x': twitterLogo,
  instagram: instagramLogo,
  facebook: FbLogo,
  advertisements: adsLogo,
  apk : apkLogo,
  // advertisements: apkLogo,
  // android: androidLogo,
  // url: urlLogo,
  // domain: domainLogo,
  // 'financial fraud': financialLogo,
  // scribd: scribdLogo,
};

// Fallback emojis
const fallbackEmojis = {
  twitter: 'bird',
  instagram: 'camera',
  telegram: 'airplane',
  'document leaks': 'page',
  ads: 'megaphone',
  android: 'robot',
  url: 'link',
  domain: 'globe',
  'financial fraud': 'credit card',
  scribd: 'note',
};

const ThreatSourceBar = ({ data = [] }) => {
  const total = data.reduce((sum, p) => sum + (p.critical + p.high + p.medium + p.low), 0);

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-gray-700">Threats by Source Platform</h3>
          <InfoTooltip text="Breakdown of critical threats detected across monitored platforms and sources." />
        </div>
        <div className="text-sm text-gray-600">
          <span className="font-medium">Total Platforms:</span>{' '}
          <span className="font-semibold text-gray-900">{total.toLocaleString()}</span>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-4">
        {data.map((platform, i) => {
          const count = platform.critical + platform.high + platform.medium + platform.low;
          const platformKey = platform.platform.toLowerCase();
          const logoSrc = platformLogoMap[platformKey];
          const fallbackEmoji = fallbackEmojis[platformKey] || 'bar chart';

          return (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all duration-200 cursor-default"
            >
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center overflow-hidden border border-gray-200">
                  {logoSrc ? (
                    <img
                      src={logoSrc}
                      alt={platform.platform}
                      className="w-8 h-8 object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <div className={`text-2xl ${logoSrc ? 'hidden' : 'flex'} items-center justify-center w-full h-full`}>
                    {fallbackEmoji}
                  </div>
                </div>

                <div className="text-2xl font-bold text-gray-900">{count.toLocaleString()}</div>
                <div className="text-xs text-gray-600 text-center font-medium">
                  {platform.platform}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {data.length === 0 && (
        <p className="text-center text-gray-500 text-sm py-8">No platform data available</p>
      )}
    </div>
  );
};


/* ---------- MAIN COMPONENT ---------- */
const ThreatLandscape = () => {
  const [pieData, setPieData] = useState([]);
  const [barData, setBarData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("Last Month"); // matches dropdown labels

  // ---------- Helper: format date range (same as GlobalLeakSummary) ----------
  const getDateRange = () => {
    const now = new Date();
    const formatDate = (date) => {
      const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
      ];
      return `${months[date.getMonth()]} ${date.getDate()}`;
    };

    switch (selectedPeriod) {
      case "Today":
        return formatDate(now);
      case "This Week": {
        const start = new Date(now);
        start.setDate(now.getDate() - now.getDay());
        const end = new Date(start);
        end.setDate(start.getDate() + 6);
        return `${formatDate(start)} - ${formatDate(end)}`;
      }
      case "Last Week": {
        const start = new Date(now);
        start.setDate(now.getDate() - now.getDay() - 7);
        const end = new Date(start);
        end.setDate(start.getDate() + 6);
        return `${formatDate(start)} - ${formatDate(end)}`;
      }
      case "This Month": {
        const start = new Date(now.getFullYear(), now.getMonth(), 1);
        return `${formatDate(start)} - ${formatDate(now)}`;
      }
      case "Last Month": {
        const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const end = new Date(now.getFullYear(), now.getMonth(), 0);
        return `${formatDate(start)} - ${formatDate(end)}`;
      }
      case "This Year": {
        const start = new Date(now.getFullYear(), 0, 1);
        return `${formatDate(start)} - ${formatDate(now)}`;
      }
      case "Last Year": {
        const start = new Date(now.getFullYear() - 1, 0, 1);
        const end = new Date(now.getFullYear() - 1, 11, 31);
        return `${formatDate(start)} - ${formatDate(end)}`;
      }
      case "Total":
        return "All Time";
      default:
        return "";
    }
  };

  // ---------- API CALL ----------
  const fetchThreatData = async (periodLabel) => {
    setLoading(true);
    setError(null);
    try {
      const sortKey = periodLabel.toLowerCase().replace(" ", "_"); // e.g. "last_month"
      const res = await fetch(`${API_URL}brandfence/v1/dashboard/get-threat-landscape`, {
        method: "POST",
        headers: { "Accept": "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ sort: sortKey }),
      });
      const json = await res.json();

      if (!json.success || !json.data) throw new Error(json.message || "Failed");

      // Pie data
      setPieData(
        json.data.threats_by_category.map(c => ({
          category: c.category,
          count: c.count,
        }))
      );

      // Bar data
      setBarData(
        json.data.threats_by_source_platform.map(p => ({
          platform:
            p.platform === "FB" ? "Facebook" :
            p.platform === "Twitter" ? "Twitter/X" : p.platform,
          critical: p.critical,
          high: p.high,
          medium: p.medium,
          low: p.low,
        }))
      );

      // If API returns startDate/endDate → use them
      const { startDate, endDate } = json.data;
      if (startDate && endDate) {
        const fmt = (d) => new Date(d).toLocaleDateString(undefined, { month: "short", day: "numeric" });
        // setPeriodLabel(`${fmt(startDate)} – ${fmt(endDate)}`);
        // → But we prefer the computed range from dropdown
      }
    } catch (e) {
      setError(e.message);
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  // ---------- Handlers ----------
  const handlePeriodSelect = (period) => {
    setSelectedPeriod(period);
    setDropdownOpen(false);
    fetchThreatData(period);
  };

  // ---------- Initial load ----------
  useEffect(() => {
    fetchThreatData(selectedPeriod);
  }, []);

  return (
    <div className="bg-gray-50">
      <div className="mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-6">

          {/* ---------- Header (same style as GlobalLeakSummary) ---------- */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-semibold text-gray-900">Threat Landscape</h2>
                {/* <InfoTooltip text="Overview of threats across categories and source platforms." /> */}
              </div>
              <div className="text-sm text-gray-500">{getDateRange()}</div>
            </div>

            <PeriodDropdown
              isOpen={dropdownOpen}
              selectedPeriod={selectedPeriod}
              onToggle={() => setDropdownOpen(v => !v)}
              onSelect={handlePeriodSelect}
              onClose={() => setDropdownOpen(false)}
            />
          </div>

          {/* ---------- Loading ---------- */}
          {loading && (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
            </div>
          )}

          {/* ---------- Error ---------- */}
          {error && (
            <div className="text-red-600 text-center p-4 bg-red-50 rounded-md mb-4">
              Error: {error}
            </div>
          )}

          {/* ---------- Charts ---------- */}
          {!loading && !error && (pieData.length || barData.length) && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {pieData.length && <ThreatLandscapePie data={pieData} />}
              {barData.length && <ThreatSourceBar data={barData} />}
            </div>
          )}

          {/* ---------- Empty ---------- */}
          {!loading && !error && !pieData.length && !barData.length && (
            <div className="text-gray-500 text-center p-8">No threat data available.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ThreatLandscape;