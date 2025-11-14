import React, { useEffect, useState } from 'react';
import MetricCard from './MetricCard';
import { getOverviewStats } from '../api/api'
import InfoTooltip from './info/InfoTooltip';

const TopMetrics = ({range = 'October 6-10' }) => {
	const [overview, setOverview] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const res = await getOverviewStats();
				if (res.success && res.data.length > 0) {
					setOverview(res.data[0]);
				} else {
					setError('No data available');
				}
			} catch (err) {
				console.error('Error fetching overview stats:', err);
				setError('Failed to fetch overview stats');
			} finally {
				setLoading(false);
			}
		};
		fetchData();
	}, []);

	if (loading) {
		return (
			<div className="p-4 text-center text-gray-500">
				Loading BotFence Overview...
			</div>
		);
	}

	if (error) {
		return (
			<div className="p-4 text-center text-red-500">
				{error}
			</div>
		);
	}

	return (
		<div className="flex flex-col gap-4 p-4 rounded-lg bg-white shadow-md">
			<h1 className="flex items-center gap-2 text-md font-semibold">
				BotFence Overview{' '}
				<InfoTooltip message="Summary of total bot activity, blocked IPs, and traffic trends during the selected period"/>
				<div className='text-sm text-gray-500'>{range}</div>
			</h1>

			<div className="grid grid-cols-1 gap-4 md:grid-cols-4">
				<MetricCard
					title="Bot IPs Blocked"
					value={overview.bot_ips_blocked.toLocaleString()}
					points={[50, 60, 40, 70, 60, 80]} // can be dynamic later
				/>
				<MetricCard
					title="Malicious Requests Blocked"
					value={`${(overview.malicious_requests_blocked / 1_000_000).toFixed(2)} M`}
					points={[20, 40, 30, 60, 50, 70]}
				/>
				<MetricCard
					title="Total Traffic Processed"
					value={`${(overview.total_traffic_processed / 1_000_000).toFixed(2)} M`}
					points={[80, 70, 90, 85, 95, 100]}
				/>
				<MetricCard
					title="Bot Traffic Percentage"
					value={`${overview.blocking_effectiveness_percent}%`}
					points={[10, 20, 15, 18, 22, 20]}
				/>
			</div>
		</div>
	);
};

export default TopMetrics;
