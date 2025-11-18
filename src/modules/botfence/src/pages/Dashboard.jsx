// src/pages/Dashboard.jsx
import React, { useState } from 'react';
import InfoTip from '../../../../core/components/InfoTip';

import TopMetrics from '../components/TopMetrics';
import Donut from '../components/Donut';
import LineChart from '../components/LineChart';
import AIRecommendations from '../components/AIRecommendations';
import GeoHeatmap from '../components/GeoHeatMap';
import { Export } from '../components/export/export';
import PeriodDropdown from '../../../../core/components/PeriodDropdown';
import CriticalApplicationPaths from '../components/CriticalApplicationPaths';
import InfoTooltip from '../components/info/InfoTooltip';

// Small presentational header kept in the page
const Header = () => (
  <div className="flex items-center justify-between w-full">
    <h1 className="text-xl font-bold text-gray-900">BotFence Overview</h1>
    {/* <Export /> */}
  </div>
);


const MainContent = ({ period, setPeriod }) => (
  <div className="grid items-start grid-cols-12 gap-6 h-[30rem]">
    {/* Bot vs Organic Traffic */}
    <div className="col-span-3 bg-white rounded-lg shadow-sm flex flex-col h-full p-4">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 text-sm font-medium">
            Bot vs Organic Traffic <InfoTooltip message="Breakdown of total traffic into human and automated (bot) sessions"/>
          </div>
          <div className="text-xs text-gray-500">October 6-10</div>
        </div>
      </div>
      <div className="flex-1">
        <Donut />
      </div>
    </div>

    {/* Line Chart - EXPANDED */}
    <div className="col-span-9 bg-white rounded-lg shadow-sm flex h-full p-4">
      <LineChart />
    </div>

    {/* AI Recommendations (temporarily removed) */}
    {/* <div className="col-span-3 bg-white rounded-lg shadow-sm flex flex-col h-full p-4">
      <div className="flex-1">
        <AIRecommendations />
      </div>
    </div> */}
  </div>
);


const Dashboard = () => {
	const [period, setPeriod] = useState('Last Week');

	return (
		<div className='p-6 space-y-6'>
			<Header />
			<TopMetrics /> 
			<MainContent period={period} setPeriod={setPeriod} />

			{/* Additional panels: Top Affected URLs + Bot Traffic Heat Map */}

			<div className="grid grid-cols-12 gap-6 py-4 h-[30rem]">
			{/* Top Affected URLs */}
			<div className="col-span-3">
				<div className="p-4 bg-white rounded-lg shadow-sm flex flex-col h-full">
				<div className="flex items-center justify-between mb-3">
					<div className="flex items-center gap-2">
					<div className="text-sm font-medium">Top Affected URLs</div>
					<InfoTooltip message="Most common types of automated attacks detected — like scraping, credential stuffing, or fake registrations"/>
					</div>
				</div>
        <CriticalApplicationPaths />
				</div>
			</div>

			{/* GeoHeatmap */}
			<div className="col-span-9 bg-white rounded-lg shadow-sm h-full">
				<GeoHeatmap />
			</div>
			</div>
		</div>
	);
};

export default Dashboard;
