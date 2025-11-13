import React from 'react';
import Sparkline from './Sparkline';

const MetricCard = ({ title, value, points }) => (
	<div className="p-4 bg-white rounded-lg shadow-md border border-[#1B59F814] h-32 flex justify-between items-center overflow-hidden">
		<div className="flex flex-col justify-between h-full">
			<div className="text-base text-[#656565] font-medium whitespace-nowrap">
				{title}
			</div>
			<div className="text-2xl font-semibold whitespace-nowrap py-4">
				{value}
			</div>
		</div>

		<div className="w-32 h-16 flex items-center justify-center">
			<Sparkline points={points} />
		</div>
	</div>
);

export default MetricCard;
