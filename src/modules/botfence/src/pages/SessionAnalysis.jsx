import React, { useState } from 'react';
import { Search } from 'lucide-react';
import Pagination from '../../../../core/components/pagination';
import TopBlockedIps from '../components/tables/TopBlockedIps';
import CriticalApplicationPaths from '../components/tables/CriticalApplicationPaths';
import MostAffectedRoutes from '../components/tables/MostAffectedRoutes';
export default function SessionAnalysis() {
	const [activeTab, setActiveTab] = useState('Top Blocked IPs');
	return (
		<div className='relative w-full h-full p-4 text-black bg-white rounded-lg shadow-md'>
			<div className='flex items-center justify-between '>
				<div className='flex gap-8'>
					{[
						'Top Blocked IPs',
						'Critical Application Paths',
						'Top Countries by Bot Traffic',
					].map((tab) => (
						<button
							key={tab}
							onClick={() => setActiveTab(tab)}
							className={`pb-3 px-1 font-medium ${
								activeTab === tab
									? 'text-blue-600 cursor-pointer'
									: 'text-gray-500 hover:text-gray-700 cursor-pointer'
							}`}
							style={
								activeTab === tab
									? {
											borderBottom:
												'2px solid var(--Color-Blue-blue-600, #1E64C8)',
									  }
									: { borderBottom: '2px solid transparent' }
							}
						>
							{tab}
						</button>
					))}
				</div>
				<div className='flex items-center gap-4'>
					<div className='relative w-[417px] h-[36px]'>
						<Search className='absolute w-4 h-4 text-gray-500 transform -translate-y-1/2 left-3 top-1/2' />
						<input
							value={''}
							onChange={() => {}}
							className='w-full h-full pl-9 pr-3 bg-gray-100 text-gray-900 rounded-[10px] focus:outline-none text-sm'
							placeholder='Search by vendor name'
							aria-label='Search vendors'
						/>
					</div>
					<Pagination
						from={1}
						to={2}
						totalRows={2}
						pageIndex={2}
						onPageChange={() => {}}
					/>
				</div>
			</div>
			<div className='mt-6'>
				{activeTab === 'Top Blocked IPs' && <TopBlockedIps />}
				{activeTab === 'Critical Application Paths' && <CriticalApplicationPaths />}
				{activeTab === 'Top Countries by Bot Traffic' && <MostAffectedRoutes />}
			</div>
		</div>
	);
}
