import React, { useEffect, useMemo, useState } from 'react';
import {
	LineChart as RechartsLineChart,
	Line,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
} from 'recharts';
import { getBotActivityTrend } from '../api/api'

const LineChart = ({ title = 'Bot Activity Trend' }) => {
	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const res = await getBotActivityTrend();
				if (res?.success && Array.isArray(res.data)) {
					const formatted = res.data.map((item) => ({
						date: new Date(item.time).toLocaleTimeString([], {
							hour: '2-digit',
							minute: '2-digit',
						}),
						TOTAL: item.total_requests,
					}));
					setData(formatted);
				}
			} catch (err) {
				console.error('Error loading bot trend:', err);
			} finally {
				setLoading(false);
			}
		};
		fetchData();
	}, []);

	const formatY = (v) => {
		if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`;
		if (v >= 1_000) return `${Math.round(v / 1_000)}k`;
		return v;
	};

	const CustomTooltip = ({ active, payload, label }) => {
		if (!active || !payload?.length) return null;
		return (
			<div className='p-3 bg-white border border-gray-200 rounded-lg shadow-lg'>
				<p className='mb-1 text-sm font-semibold text-gray-800'>{label}</p>
				{payload.map((p, i) => (
					<div key={i} className='flex items-center gap-2 text-xs'>
						<div
							className='w-2 h-2 rounded-full'
							style={{ backgroundColor: p.color }}
						/>
						<span className='text-gray-600'>{p.name}:</span>
						<span className='font-medium text-gray-800'>
							{p.value?.toLocaleString?.() ?? p.value}
						</span>
					</div>
				))}
			</div>
		);
	};

	if (loading) return <p className='text-center'>Loading...</p>;

	return (
		<div className='relative w-full p-4 bg-white rounded-lg shadow-sm'>
			<div className='flex items-start justify-between mb-3'>
				<h2 className='text-lg font-semibold text-gray-800'>{title}</h2>
			</div>
			<ResponsiveContainer width='100%' height={300}>
				<RechartsLineChart data={data}>
					<CartesianGrid strokeDasharray='3 3' />
					<XAxis dataKey='date' tick={{ fontSize: 12 }} />
					<YAxis tickFormatter={formatY} />
					<Tooltip content={<CustomTooltip />} />
					<Line
						type='monotone'
						dataKey='TOTAL'
						stroke='#3b82f6'
						strokeWidth={2}
						dot={false}
					/>
				</RechartsLineChart>
			</ResponsiveContainer>
		</div>
	);
};

export default LineChart;
