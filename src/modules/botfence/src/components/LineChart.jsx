import React, { useEffect, useState } from 'react';
import {
	LineChart as RechartsLineChart,
	Line,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
	Area,
	ComposedChart,
} from 'recharts';
import { getBotActivityTrend } from '../api/api';
import PeriodDropdown from '../../../../core/components/PeriodDropdown';
import InfoTooltip from './info/InfoTooltip';

const LineChart = ({ title = 'Bot Activity Trend', period = 'last_month' }) => {
	const [data, setData] = useState([]);
	const [loading, setLoading] = useState(true);
	const [totalBotActivity, setTotalBotActivity] = useState(0);
	const [selectedPeriod, setSelectedPeriod] = useState(period);
	const [isDropdownOpen, setDropdownOpen] = useState(false);

	useEffect(() => {
	const fetchData = async () => {
		setLoading(true);
		try {
		const res = await getBotActivityTrend(selectedPeriod);
		if (res?.success && Array.isArray(res.data)) {
			const formatted = res.data.map((item) => ({
			date: item.date.split('-').slice(1).join('/'),
			TotalTraffic: item.totalTraffic,
			BotTraffic: item.botTraffic,
			}));
			setData(formatted);

			const total = res.data.reduce((sum, item) => sum + item.botTraffic, 0);
			setTotalBotActivity(total);
		}
		} catch (err) {
		console.error('Error loading bot trend:', err);
		} finally {
		setLoading(false);
		}
	};
	fetchData();
	}, [selectedPeriod]);

	const formatY = (v) => {
		if (v >= 1_000_000) return `${Math.floor(v / 1_000_000)}M`;
		if (v >= 1_000) return `${Math.floor(v / 1_000)}k`;
		return v;
	};

	const formatBotActivity = (value) => {
		if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
		if (value >= 1_000) return `${Math.floor(value / 1_000)}k`;
		return value;
	};

	const CustomTooltip = ({ active, payload, label }) => {
		if (!active || !payload?.length) return null;

		const uniquePayload = payload.filter(
			(p, index, self) =>
				index === self.findIndex((t) => t.dataKey === p.dataKey)
		);

	return (
		<div
			style={{
				backgroundColor: 'white',
				border: '1px solid #e5e7eb',
				borderRadius: '8px',
				padding: '12px 16px',
				boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
			}}
		>
			<div
				style={{
					fontWeight: '600',
					marginBottom: '8px',
					fontSize: '14px',
					color: '#111827',
				}}
			>
				{label}
			</div>

			{uniquePayload.map((p, i) => (
				<div
					key={i}
					style={{
						display: 'flex',
						alignItems: 'center',
						gap: '8px',
						marginTop: '4px',
					}}
				>
					<div
						style={{
							width: '12px',
							height: '12px',
							borderRadius: '50%',
							backgroundColor: p.color,
						}}
					/>
					<span style={{ fontSize: '13px', color: '#6b7280' }}>
						{p.name}:
					</span>
					<span
						style={{
							fontWeight: '600',
							fontSize: '13px',
							color: '#111827',
						}}
					>
						{p.value?.toLocaleString?.() ?? p.value}
					</span>
				</div>
			))}
		</div>
	);
};

	const CustomDot = (props) => {
		const { cx, cy, stroke } = props;
		return (
			<circle
				cx={cx}
				cy={cy}
				r={4}
				fill="white"
				stroke={stroke}
				strokeWidth={2.5}
			/>
		);
	};

	if (loading) return <div style={{ padding: '20px' }}>Loading...</div>;

	return (
		<div style={{ 
			width: '100%', 
			height: '100%',
		}}>
			<div 
		className="flex items-center justify-between" 
		style={{ marginBottom: '24px' }}
		>
		<div className="flex items-center gap-2">
			<h3
			style={{
				fontSize: '18px',
				fontWeight: '600',
				margin: 0,
				color: '#111827',
			}}
			>
			{title}
			</h3>
			<InfoTooltip message="Daily traffic volume showing how bot and human activity changed over the week"/>
		</div>

		<PeriodDropdown
		isOpen={isDropdownOpen}
		selectedPeriod={selectedPeriod}
		onToggle={() => setDropdownOpen(!isDropdownOpen)}
		onClose={() => setDropdownOpen(false)}
		onSelect={(value) => setSelectedPeriod(value)}
		/>
		</div>
			<div style={{ position: 'relative' }}>
				<ResponsiveContainer width="100%" height={400}>
					<ComposedChart 
						data={data}
						margin={{ top: 20, right: 30, left: 10, bottom: 20 }}
					>
						<defs>
							<linearGradient id="colorTotalTraffic" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stopColor="#60a5fa" stopOpacity={0.2}/>
								<stop offset="100%" stopColor="#60a5fa" stopOpacity={0}/>
							</linearGradient>
							<linearGradient id="colorBotTraffic" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stopColor="#f472b6" stopOpacity={0.2}/>
								<stop offset="100%" stopColor="#f472b6" stopOpacity={0}/>
							</linearGradient>
						</defs>
						<CartesianGrid 
							strokeDasharray="0" 
							stroke="#f3f4f6"
							vertical={false}
						/>
						<XAxis 
							dataKey="date"
							axisLine={false}
							tickLine={false}
							tick={{ fill: '#6b7280', fontSize: 13 }}
							dy={10}
						/>
						<YAxis 
							tickFormatter={formatY}
							axisLine={false}
							tickLine={false}
							tick={{ fill: '#6b7280', fontSize: 13 }}
							dx={-5}
						/>
						<Tooltip content={<CustomTooltip />} />
						<Area
							type="monotone"
							dataKey="TotalTraffic"
							stroke="none"
							fill="url(#colorTotalTraffic)"
							fillOpacity={1}
						/>
						<Area
							type="monotone"
							dataKey="BotTraffic"
							stroke="none"
							fill="url(#colorBotTraffic)"
							fillOpacity={1}
						/>
						<Line 
							type="monotone" 
							dataKey="TotalTraffic" 
							stroke="#60a5fa"
							strokeWidth={2.5}
							dot={<CustomDot stroke="#60a5fa" />}
							activeDot={{ r: 5, fill: 'white', stroke: '#60a5fa', strokeWidth: 2.5 }}
							name="Total Traffic"
						/>
						<Line 
							type="monotone" 
							dataKey="BotTraffic" 
							stroke="#f472b6"
							strokeWidth={2.5}
							dot={<CustomDot stroke="#f472b6" />}
							activeDot={{ r: 5, fill: 'white', stroke: '#f472b6', strokeWidth: 2.5 }}
							name="Bot Traffic"
						/>
					</ComposedChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
};

export default LineChart;