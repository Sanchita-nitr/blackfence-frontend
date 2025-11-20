import React from 'react';
import Search from '../ui/search';
import Filter from '../ui/filter';
import FilterPopup from '../cards/FilterPopup';

const HeatMapControls = ({
	// searchTerm,
	setSearchTerm,
	// dateRange,
	// setDateRange,
	selectedSeverities,
	setSelectedSeverities,
	showFilter,
	setShowFilter,
}) => (
	<div className='flex items-center gap-4 px-5'>
		<Search onSearch={setSearchTerm} className='bg-gray-100 rounded-lg w-auto' />
		<button
			onClick={() => setShowFilter(true)}
			className='flex items-center justify-center h-8 w-8 rounded-lg border border-[#99C3FF] text-[#1E64C8] cursor-pointer'
		>
			<Filter />
		</button>
		{showFilter && (
			<div className='fixed inset-0 flex items-center justify-center bg-black/40 z-50  cursor-pointer '>
				<div className='relative'>
					<FilterPopup
						// @ts-expect-error idk
						selectedSeverities={selectedSeverities}
						onSeverityChange={setSelectedSeverities}
						onClose={() => setShowFilter(false)}
					/>
					<button
						onClick={() => setShowFilter(false)}
						className='absolute top-3 right-3 text-gray-500 hover:text-gray-700 cursor-pointer'
					>
						✕
					</button>
				</div>
			</div>
		)}
	</div>
);

export default HeatMapControls;
