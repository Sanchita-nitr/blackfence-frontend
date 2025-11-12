import React from 'react';
import { AIinsightsInfo } from '../ui/banner';
import InfoIcon from '../ui/info';

const dummyData = [
	'2 vendors show credential leaks of employees.',
	'Multiple unauthorized logins detected.',
	'Suspicious file uploads detected.',
	'Phishing attempts targeting executives.',
	'New malware strain identified in recent email.',
	'2 vendors show credential leaks of employees.',
	'Multiple unauthorized logins detected.',
	'Suspicious file uploads detected.',
	'Phishing attempts targeting executives.',
	'New malware strain identified in recent email.',
];

const HomeAIinsightsCard = () => {
	return (
		<div className='flex flex-col gap-4 w-full max-w-xl px-5 py-4'>
			<div className='flex items-center justify-between '>
				<h3 className='text-md font-semibold flex items-center gap-2'>
					Urgent AI Insights
					<div className='relative group cursor-pointer'>
						<InfoIcon />
						<div className='absolute left-full top-1/2 transform -translate-y-1/2 ml-2 hidden group-hover:block z-10'>
							<AIinsightsInfo />
						</div>
					</div>
				</h3>
			</div>

			<div className='overflow-y-auto scroll-container  h-[20rem]'>
				{dummyData.map((item, idx) => (
					<div
						key={idx}
						className='h-10 w-[380px] mb-3 last:mb-0 rounded-md bg-[#C3DCFF]  border border-[#2997FF] p-3 text-black shadow-sm'
						style={{ minHeight: '56px', display: 'flex', alignItems: 'center' }}
					>
						<p className='text-sm'>{item}</p>
					</div>
				))}
			</div>
		</div>
	);
};

export default HomeAIinsightsCard;
