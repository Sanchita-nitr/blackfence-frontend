import React from 'react';


const DashboardCardLayout= ({
	left,
	right,
	leftClass = 'w-3/4',
	rightClass = 'w-1/3',
	containerClass = '',
}) => (
	<div className={`flex items-center gap-6 ${containerClass}`}>
		<div
			className={`${leftClass} rounded-lg bg-white shadow-md h-full flex flex-col`}
		>
			{left}
		</div>
		<div className={`${rightClass} rounded-lg bg-white shadow-md h-full`}>
			{right}
		</div>
	</div>
);

export default DashboardCardLayout;
