import React, { useEffect, useState } from 'react';
import MetricCard from './MetricCard';
import { getOverviewStats } from '../api/api'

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
				<svg
					width="18"
					height="18"
					viewBox="0 0 18 18"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						d="M8.96484 17.9297C7.74023 17.9297 6.58594 17.6953 5.50195 17.2266C4.42383 16.7578 3.47168 16.1104 2.64551 15.2842C1.81934 14.458 1.17188 13.5059 0.703125 12.4277C0.234375 11.3438 0 10.1895 0 8.96484C0 7.74023 0.234375 6.58887 0.703125 5.51074C1.17188 4.42676 1.81641 3.47168 2.63672 2.64551C3.46289 1.81934 4.41504 1.17187 5.49316 0.703125C6.57715 0.234375 7.73145 0 8.95605 0C10.1807 0 11.335 0.234375 12.4189 0.703125C13.5029 1.17187 14.458 1.81934 15.2842 2.64551C16.1104 3.47168 16.7578 4.42676 17.2266 5.51074C17.6953 6.58887 17.9297 7.74023 17.9297 8.96484C17.9297 10.1895 17.6953 11.3438 17.2266 12.4277C16.7578 13.5059 16.1104 14.458 15.2842 15.2842C14.458 16.1104 13.5029 16.7578 12.4189 17.2266C11.3408 17.6953 10.1895 17.9297 8.96484 17.9297ZM7.38281 14.0449H11.0654C11.2529 14.0449 11.4111 13.9863 11.54 13.8691C11.6689 13.7461 11.7334 13.5908 11.7334 13.4033C11.7334 13.2275 11.6689 13.0781 11.54 12.9551C11.4111 12.8262 11.2529 12.7617 11.0654 12.7617H9.94922V8.16504C9.94922 7.91895 9.8877 7.71973 9.76465 7.56738C9.64746 7.41504 9.47168 7.33887 9.2373 7.33887H7.53223C7.35059 7.33887 7.19531 7.40332 7.06641 7.53223C6.9375 7.65527 6.87305 7.80469 6.87305 7.98047C6.87305 8.16797 6.9375 8.32324 7.06641 8.44629C7.19531 8.56348 7.35059 8.62207 7.53223 8.62207H8.49902V12.7617H7.38281C7.19531 12.7617 7.03711 12.8262 6.9082 12.9551C6.7793 13.0781 6.71484 13.2275 6.71484 13.4033C6.71484 13.5908 6.7793 13.7461 6.9082 13.8691C7.03711 13.9863 7.19531 14.0449 7.38281 14.0449ZM8.88574 5.83594C9.21973 5.83594 9.49805 5.72168 9.7207 5.49316C9.94922 5.25879 10.0635 4.97754 10.0635 4.64941C10.0635 4.31543 9.94922 4.03418 9.7207 3.80566C9.49805 3.57129 9.21973 3.4541 8.88574 3.4541C8.55762 3.4541 8.27637 3.57129 8.04199 3.80566C7.81348 4.03418 7.69922 4.31543 7.69922 4.64941C7.69922 4.97754 7.81348 5.25879 8.04199 5.49316C8.27637 5.72168 8.55762 5.83594 8.88574 5.83594Z"
						fill="#1E64C8"
					/>
				</svg>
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
					title="Blocking Effectiveness"
					value={`${overview.blocking_effectiveness_percent}%`}
					points={[10, 20, 15, 18, 22, 20]}
				/>
			</div>
		</div>
	);
};

export default TopMetrics;
