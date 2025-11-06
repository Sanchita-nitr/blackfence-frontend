// src/pages/Dashboard.jsx
import React, { useState } from 'react';
import { DownloadCloud, ChevronDown } from 'lucide-react';
import InfoTip from '../../../../core/components/InfoTip';
import RegionMap from '../../../../modules/breachfence/src/components/RegionMap';

import TopMetrics from '../components/TopMetrics';
import Donut from '../components/Donut';
import LineChart from '../components/LineChart';
import AiPanel from '../components/AiPanel';
import AIRecommendations from '../components/AIRecommendations';

// Small presentational header kept in the page
const Header = ({ range = 'October 6-10' }) => (
	<div className='flex items-center justify-between'>
		<div className='flex items-center space-x-3'>
			<div className='text-sm text-gray-500'>{range}</div>
			<button className='flex items-center px-3 py-2 text-white bg-blue-600 rounded hover:opacity-95'>
				<DownloadCloud className='w-4 h-4 mr-2' /> Export
			</button>
		</div>
	</div>
);

const MainContent = ({ period, setPeriod }) => (
	<div className='grid items-start grid-cols-1 gap-6 lg:grid-cols-3 h-[30rem] '>
		<div className='h-[30rem] col-span-1 p-4 bg-white rounded-lg shadow-sm'>
			<div className='flex items-center justify-between mb-3'>
				<div>
					<div className='text-sm font-medium'>Bot vs Human Traffic</div>
					<div className='text-xs text-gray-500'>October 6-10</div>
				</div>
				<select
					value={period}
					onChange={(e) => setPeriod(e.target.value)}
					className='px-2 py-1 text-sm border rounded'
				>
					<option>Last Week</option>
					<option>Last Month</option>
				</select>
			</div>
			<Donut />
		</div>

		<div className='h-[30rem] col-span-1 lg:col-span-1 lg:col-start-2 lg:col-end-3'>
			<LineChart />
		</div>

		<div className='col-span-1  h-[30rem] '>
			<AIRecommendations />
		</div>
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
			<div className='grid grid-cols-1 gap-6 lg:grid-cols-3'>
				{/* Left: Top Affected URLs */}
				<div className='col-span-1'>
					<div className='p-4 bg-white rounded-lg shadow-sm'>
						<div className='flex items-center justify-between mb-3'>
							<div className='flex items-center gap-2'>
								<div className='text-sm font-medium'>Top Affected URLs</div>
								<InfoTip text='Top URLs targeted by bot traffic' />
							</div>
							<select className='px-3 py-1 text-sm border rounded'>
								<option>Last Week</option>
								<option>This Month</option>
								<option>Total</option>
							</select>
						</div>

						{/* simple bars list */}
						<div className='space-y-4'>
							{[
								{ url: 'appointment/checkissiotavailable', pct: 80 },
								{ url: 'app/checkissi', pct: 60 },
								{ url: 'oint/otavailable', pct: 30 },
								{ url: 'int/checkissiot', pct: 10, count: 5789 },
							].map((u, i) => (
								<div key={i} className='flex items-center justify-between'>
									<div className='w-3/4'>
										<div className='text-xs text-gray-700 truncate'>
											{u.url}
										</div>
										<div className='w-full h-3 mt-2 overflow-hidden bg-gray-100 rounded'>
											<div
												className='h-3 bg-slate-600'
												style={{ width: `${u.pct}%` }}
											/>
										</div>
									</div>
									<div className='w-1/4 text-sm font-medium text-right text-gray-700'>
										{u.count ? u.count.toLocaleString() : `${u.pct}%`}
									</div>
								</div>
							))}
						</div>
					</div>
				</div>

				{/* Right: Bot Traffic Heat Map (use RegionMap component) */}
				<div className='col-span-1 lg:col-span-2'>
					<RegionMap />
				</div>
			</div>
		</div>
	);
};

export default Dashboard;
