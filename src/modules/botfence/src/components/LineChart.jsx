import React, { useMemo, useState } from 'react';
import {
	LineChart as RechartsLineChart,
	Line,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
} from 'recharts';

const LineChart = ({ title = 'Bot Activity Trend', data: propData }) => {
	// Demo/static data when no prop data provided
	const sample = useMemo(
		() => [
			{ date: '01/08', TOTAL: 4000000, BOT: 800000 },
			{ date: '02/08', TOTAL: 2500000, BOT: 500000 },
			{ date: '03/08', TOTAL: 3000000, BOT: 600000 },
			{ date: '04/08', TOTAL: 4500000, BOT: 700000 },
			{ date: '05/08', TOTAL: 5000000, BOT: 900000 },
			{ date: '06/08', TOTAL: 2000000, BOT: 300000 },
		],
		[]
	);

	const data =
		propData && Array.isArray(propData) && propData.length ? propData : sample;

	const [period, setPeriod] = useState('3 Months');

	const formatY = (v) => {
		if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`;
		if (v >= 1_000) return `${Math.round(v / 1_000)}k`;
		return v;
	};

	const getDomainY = () => {
		if (!data || data.length === 0) return [0, 100_000];
		const values = data.flatMap((d) => [d.TOTAL ?? 0, d.BOT ?? 0]);
		const max = Math.max(...values, 0);
		if (max === 0) return [0, 10];
		const top = Math.ceil((max * 1.15) / 100_000) * 100_000;
		return [0, top];
	};

	const getTicksY = () => {
		const [, max] = getDomainY();
		const step = max / 5;
		return [0, step, step * 2, step * 3, step * 4, max].map(Math.round);
	};

	const CustomTooltip = ({ active, payload, label }) => {
		if (!active || !payload?.length) return null;
		return (
			<div className='p-3 bg-white border border-gray-200 rounded-lg shadow-lg'>
				<p className='mb-1 text-sm font-semibold text-gray-800'>{label}</p>
				{payload
					.sort((a, b) => (b.value ?? 0) - (a.value ?? 0))
					.map((p, i) => (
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

	return (
		<div className='relative w-full p-4 bg-white rounded-lg shadow-sm'>
			<div className='flex items-start justify-between mb-3'>
				<div>
					<div className='text-sm font-medium'>{title}</div>
					<div className='text-xs text-gray-500'>October 2025</div>
				</div>

				<div className='flex items-center space-x-2'>
					<div className='hidden mr-2 text-xs text-gray-500 sm:block'>
						Period
					</div>
					<select
						className='px-2 py-1 text-sm border rounded'
						value={period}
						onChange={(e) => setPeriod(e.target.value)}
					>
						<option>7 days</option>
						<option>3 Months</option>
						<option>12 Months</option>
					</select>
				</div>
			</div>

			<div style={{ width: '100%' }} className='h-[25rem]'>
				<ResponsiveContainer width='100%' height='100%'>
					<RechartsLineChart
						data={data}
						margin={{ top: 5, right: 30, left: 10, bottom: 5 }}
					>
						<CartesianGrid
							strokeDasharray='3 3'
							stroke='#e5e7eb'
							vertical={false}
						/>
						<XAxis
							dataKey='date'
							tick={{ fill: '#6b7280', fontSize: 12 }}
							axisLine={{ stroke: '#e5e7eb' }}
							tickLine={false}
							dy={10}
						/>
						<YAxis
							tick={{ fill: '#6b7280', fontSize: 12 }}
							axisLine={{ stroke: '#e5e7eb' }}
							tickLine={false}
							tickFormatter={formatY}
							domain={getDomainY()}
							ticks={getTicksY()}
							dx={-10}
						/>
						<Tooltip
							content={<CustomTooltip />}
							cursor={{ stroke: '#dbeafe', strokeWidth: 2 }}
						/>

						{/* TOTAL (blue) */}
						<Line
							type='monotone'
							dataKey='TOTAL'
							name='Total'
							stroke='#2563EB'
							strokeWidth={2}
							dot={false}
							activeDot={{
								r: 6,
								stroke: '#fff',
								strokeWidth: 2,
								fill: '#2563EB',
							}}
						/>

						{/* BOT (pink dashed) */}
						<Line
							type='monotone'
							dataKey='BOT'
							name='Bot'
							stroke='#F472B6'
							strokeWidth={2}
							strokeDasharray='6 6'
							dot={false}
							activeDot={{
								r: 6,
								stroke: '#fff',
								strokeWidth: 2,
								fill: '#F472B6',
							}}
						/>
					</RechartsLineChart>
				</ResponsiveContainer>
			</div>

			<div className='absolute px-4 py-2 -mt-8 transform -translate-x-1/2 bg-white rounded-full shadow left-1/2'>
				{`${(data.reduce((s, d) => s + (d.BOT ?? 0), 0) / 1000).toFixed(
					0
				)}k Bot Activity`}
			</div>
		</div>
	);
};

export default LineChart;
