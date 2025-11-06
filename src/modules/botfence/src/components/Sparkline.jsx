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
		<div className="w-full h-full">
			<ResponsiveContainer width="100%" height="100%">
				<AreaChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
					<XAxis dataKey="name" hide />
					<YAxis hide domain={['dataMin', 'dataMax']} />
					<Tooltip
						formatter={(val) => val}
						cursor={false}
						contentStyle={{ display: 'none' }}
					/>
					<Area
						type="monotone"
						dataKey="value"
						stroke="#3B82F6" // Tailwind blue-500
						fill="rgba(59, 130, 246, 0.15)" // soft blue fill
						strokeWidth={2}
						dot={false}
					/>
				</AreaChart>
			</ResponsiveContainer>
		</div>
	);
};

export default Sparkline;

