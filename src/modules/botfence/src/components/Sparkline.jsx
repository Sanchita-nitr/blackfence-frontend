import React from 'react';
import {
	AreaChart,
	Area,
	XAxis,
	YAxis,
	Tooltip,
	ResponsiveContainer,
} from 'recharts';

const Sparkline = ({ points = [10, 20, 15, 30, 25, 35] }) => {
	const data = points.map((p, i) => ({ name: String(i), value: p }));
	return (
		<div className='w-56 h-20'>
			<ResponsiveContainer width='100%' height='100%'>
				<AreaChart
					data={data}
					margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
				>
					<XAxis dataKey='name' hide />
					<YAxis hide domain={['dataMin', 'dataMax']} />
					<Tooltip formatter={(val) => val} cursor={false} />
					<Area
						type='monotone'
						dataKey='value'
						stroke='#60A5FA'
						fill='#dbeafe'
						strokeWidth={2}
						dot={false}
					/>
				</AreaChart>
			</ResponsiveContainer>
		</div>
	);
};

export default Sparkline;
