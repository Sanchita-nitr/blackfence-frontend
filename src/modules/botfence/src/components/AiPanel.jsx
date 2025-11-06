import React from 'react';
import { Info } from 'lucide-react';

const AiPanel = () => (
	<div className='w-64'>
		<div className='flex items-center justify-between mb-3'>
			<div className='text-sm font-medium text-purple-700'>
				AI Insights Panel
			</div>
			<Info className='w-4 h-4 text-gray-400' />
		</div>
		<div className='space-y-3'>
			<div className='p-3 text-sm bg-white rounded shadow-sm'>
				Login abuse up 34% vs last week.
			</div>
			<div className='p-3 text-sm bg-white rounded shadow-sm'>
				3 new ASNs seen across multiple endpoints.
			</div>
			<div className='p-3 text-sm bg-white rounded shadow-sm'>
				Suspicious cluster showing randomized mouse movement.
			</div>
		</div>
	</div>
);

export default AiPanel;
