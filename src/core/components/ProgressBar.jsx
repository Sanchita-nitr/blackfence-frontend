import React from 'react';

export default function ProgressBar({ progressPct }) {
	return (
		<div className='progress-area'>
			<span className='text-sm text-slate-500'>Progress</span>
			<div className='progress-bar-outer'>
				<div
					className='progress-bar-inner'
					style={{ width: `${progressPct}%` }}
				/>
			</div>
			<span className='text-blue-600'>{progressPct}%</span>
		</div>
	);
}
