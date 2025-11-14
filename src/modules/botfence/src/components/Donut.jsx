import React, { useMemo } from 'react';
import { PieChart, Pie, Cell } from 'recharts';

const Donut = ({ bot = 1234, human = 32534 }) => {
	const pieData = useMemo(
		() => [
			{ name: 'Organic', value: human, color: '#10B981' },
			{ name: 'Bot', value: bot, color: '#F43F5E' },
		],
		[bot, human]
	);

	const total = bot + human;

	const MemoizedPie = useMemo(() => {
		if (!pieData.length) return null;
		const key = pieData.map((d) => `${d.name}:${d.value}`).join('|');
		return (
			<PieChart width={300} height={300}>
				<Pie
					key={key}
					data={pieData}
					cx={150}
					cy={150}
					innerRadius={115}
					outerRadius={145}
					paddingAngle={4}
					dataKey='value'
					startAngle={90}
					endAngle={450}
					labelLine={false}
					cornerRadius={6}
				>
					{pieData.map((_, i) => (
						<Cell
							key={`cell-${i}`}
							fill={pieData[i].color}
							stroke='white'
							strokeWidth={2}
						/>
					))}
				</Pie>
			</PieChart>
		);
	}, [pieData]);

	return (
		<div className='flex flex-col items-center'>
			<div className='relative flex items-center justify-center w-[20rem] h-[20rem] bg-white'>
				<div className='flex items-center justify-center w-full h-full'>
					{MemoizedPie}
				</div>

				<div className='absolute text-center'>
					<div className='text-2xl font-semibold'>{total.toLocaleString()}</div>
					<div className='text-sm text-gray-500'>Total</div>
				</div>
			</div>

			{/* Legend below the pie */}
			<div className='flex flex-col items-center w-full mt-4 space-y-2'>
				{pieData.map((e, i) => (
					<div key={i} className='flex items-center gap-2'>
						<div
							className='w-3 h-3 rounded-sm'
							style={{ backgroundColor: e.color }}
						/>
						<span className='text-sm text-gray-700'>
							{e.name.charAt(0) + e.name.slice(1).toLowerCase()}
						</span>
						<span className='ml-2 text-sm text-gray-500'>•</span>
						<span className='ml-2 text-sm font-medium'>
							{e.value.toLocaleString()}
						</span>
					</div>
				))}
			</div>
		</div>
	);
};

export default Donut;
