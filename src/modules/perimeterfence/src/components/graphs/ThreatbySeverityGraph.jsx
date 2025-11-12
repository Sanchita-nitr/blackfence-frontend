import React, { useEffect, useRef, useMemo } from 'react';
import * as echarts from 'echarts/core';
import {
	TitleComponent,
	TooltipComponent,
	LegendComponent,
} from 'echarts/components';
import { PieChart } from 'echarts/charts';
import { CanvasRenderer } from 'echarts/renderers';
import { useDispatch, useSelector } from 'react-redux';
import { fetchThreatDistributionStat } from '../../store/dashboard/reducer';

echarts.use([
	TitleComponent,
	TooltipComponent,
	LegendComponent,
	PieChart,
	CanvasRenderer,
]);

const severityColors = {
	Critical: '#FF676B',
	High: '#FFA500',
	Medium: '#FADB15',
	Low: '#44A047',
	Informational: '#7ED6F7',
	Info: '#B0B0B0',
	Moderate: '#B39DDB',
};

const allowedSeverities = [
	'Critical',
	'High',
	'Medium',
	'Low',
	'Info',
	'Informational',
];

const ThreatbySeverityGraph = () => {
	const dispatch = useDispatch();
	const { data } = useSelector(
		(state) => state.threatDistributionStat
	);

	useEffect(() => {
		dispatch(fetchThreatDistributionStat());
	}, [dispatch]);

	// ✅ Compute filtered and ordered data once (for both chart & legend)
	const filteredData = useMemo(() => {
		return (
			data?.distribution
				?.filter((item) => allowedSeverities.includes(item.severity))
				?.sort(
					(a, b) =>
						allowedSeverities.indexOf(a.severity) -
						allowedSeverities.indexOf(b.severity)
				)
				?.map(({ severity, count }) => ({
					name: severity,
					value: count,
					itemStyle: { color: severityColors[severity] || '#CCCCCC' },
				})) || []
		);
	}, [data]);

	const chartRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!chartRef.current) return;

		const chartInstance = echarts.init(chartRef.current);

		const option= {
			tooltip: {
				trigger: 'item',
				formatter: '{b}<br/>{c} ({d}%) threats',
				backgroundColor: '#fff',
				borderColor: '#ddd',
				borderWidth: 1,
				textStyle: {
					color: '#1B1B1B',
					fontWeight: 500,
					fontSize: 12,
					fontStyle: 'normal',
					lineHeight: 16,
				},
				padding: 10,
				extraCssText: `
					width: 135px;
					height: 60px;
					box-shadow: 0px 6px 15px -2px #00000029;
					border-radius: 10px;
					opacity: 1;
				`,
			},
			legend: {
				show: false,
			},
			series: [
				{
					name: 'Threat Severity',
					type: 'pie',
					radius: ['0%', '85%'],
					center: ['50%', '50%'],
					label: {
						show: false,
					},
					labelLine: {
						show: false,
					},
					emphasis: {
						scale: true,
						scaleSize: 10,
					},
					data: filteredData,
				},
			],
		};

		chartInstance.setOption(option);

		const handleResize = () => {
			chartInstance.resize();
		};

		window.addEventListener('resize', handleResize);

		return () => {
			window.removeEventListener('resize', handleResize);
			chartInstance.dispose();
		};
	}, [filteredData]);

	return (
		<div
			style={{
				display: 'flex',
			}}
			className='-ml-10'
		>
			<div
				ref={chartRef}
				style={{
					width: '300px',
					height: '300px',
					flexShrink: 0,
				}}
			/>

			<div
				style={{
					display: 'flex',
					flexDirection: 'column',
					gap: '10px',
				}}
				className='ml-0 mt-11'
			>
				{filteredData.map((item) => (
					<div
						key={item.name}
						style={{
							display: 'flex',
							alignItems: 'center',
							gap: '12px',
						}}
					>
						<div
							style={{
								width: '18px',
								height: '18px',
								borderRadius: '50%',
								backgroundColor: item.itemStyle?.color,
								flexShrink: 0,
							}}
						/>
						<span
							style={{
								fontSize: '16px',
								color: '#333',
								fontWeight: 400,
							}}
						>
							{item.name}
						</span>
					</div>
				))}
			</div>
		</div>
	);
};

export default ThreatbySeverityGraph;
