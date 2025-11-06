import React from 'react';
import Sparkline from './Sparkline';

const MetricCard = ({ title, value, points }) => (
	<div className='p-4 bg-white rounded-lg shadow-md border border-[#1B59F814] h-32 flex gap-4 justify-between'>
		<div className='flex flex-col gap-4'>
			<div className='text-base text-[#656565] font-medium'>{title}</div>
			<div className='mt-2 text-2xl font-semibold'>{value}</div>
		</div>
		<div>
			<Sparkline points={points} />
		</div>
	</div>
);

export default MetricCard;
