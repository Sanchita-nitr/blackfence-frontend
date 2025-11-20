/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react';
// import { CalendarDays } from 'lucide-react';
// import { Box, FormControl } from '@mui/material';
import { useDispatch } from 'react-redux';
// import SelectDateCard from './selectDateCard';
import { fetchVendorHeatmap } from '../../store/dashboard/reducer';


const FilterPopup = ({ closePopup }) => {
	const dispatch = useDispatch();

	const [selectedSeverities, setSelectedSeverities] = useState([]);
	const [dateRange, setDateRange] = useState(null);
	// const [showDateSelector, setShowDateSelector] = useState(false);

	const toggleSeverity = (level) => {
		setSelectedSeverities((prev) =>
			prev.includes(level) ? prev.filter((s) => s !== level) : [...prev, level]
		);
	};

	const handleReset = () => {
		setSelectedSeverities([]);
		setDateRange(null);
	};

	const handleApply = () => {
		const params = {};

		if (dateRange) {
			const formatDate = (date) => date.toISOString().split('T')[0];

			params.startDate = formatDate(dateRange.from);
			params.endDate = formatDate(dateRange.to);
		}

		if (selectedSeverities.length > 0) {
			params.severity = selectedSeverities.join(',');
		}

		console.log('Dispatching with params:', params);
		dispatch(fetchVendorHeatmap(params));

		closePopup();
	};

	// const handleSelectDate = () => setShowDateSelector(true);
	// const handleCloseDateCard = () => setShowDateSelector(false);

	// const handleDateChange = (range: { from: Date; to: Date } | null) => {
	// 	setDateRange(range);
	// 	setShowDateSelector(false);
	// };

	// const formatDateRange = (range: { from: Date; to: Date } | null) => {
	// 	if (!range) {
	// 		return (
	// 			<span className='flex items-center gap-2 text-sm text-gray-800'>
	// 				<CalendarDays className='w-4 h-4 cursor-pointer' />
	// 				Select Date
	// 			</span>
	// 		);
	// 	}

	// 	const from = range.from.toLocaleDateString('en-US', {
	// 		month: 'short',
	// 		day: 'numeric',
	// 		year: 'numeric',
	// 	});
	// 	const to = range.to.toLocaleDateString('en-US', {
	// 		month: 'short',
	// 		day: 'numeric',
	// 		year: 'numeric',
	// 	});

	// 	return (
	// 		<span className='flex items-center gap-2 text-sm text-gray-800'>
	// 			<CalendarDays className='w-4 h-4' />
	// 			{from} - {to}
	// 		</span>
	// 	);
	// };

	return (
		<div className='w-[320px] bg-white shadow-xl rounded-2xl p-5 border border-gray-200'>
			<div className='flex items-center justify-between mb-4'>
				<h2 className='text-lg font-semibold text-gray-800'>Filters</h2>
			</div>

			{/* <h2 className='block text-sm font-medium text-gray-600 mb-2'>Date</h2>
			<div className='relative z-10 mt-2'>
				<Box>
					<FormControl fullWidth size='small'>
						<Box
							onClick={handleSelectDate}
							className='w-[250px] h-9 flex items-center gap-2 px-3 py-2 text-sm text-black/90 rounded-lg border border-[#E4E4E4] cursor-pointer hover:border-black transition-colors bg-white'
							role='button'
							aria-label='Select date range'
							tabIndex={0}
							onKeyDown={(e) => {
								if (e.key === 'Enter' || e.key === ' ') {
									handleSelectDate();
								}
							}}
						>
							{formatDateRange(dateRange)}
						</Box>
					</FormControl>
				</Box>
				 {showDateSelector && (
					// <div className='absolute top-full left-0 mt-2 z-50'>
					<SelectDateCard
						onClose={handleCloseDateCard}
						//@ts-ignore
						onDateChange={handleDateChange}
					/>
					// </div>
				)} 
			</div> */}

			<div className='mb-5 mt-4'>
				<label className='block text-sm font-medium text-gray-600 mb-2'>
					Severity
				</label>
				<div className='grid grid-cols-2 gap-2'>
					{['Critical', 'High', 'Medium', 'Low'].map((level) => (
						<button
							key={level}
							onClick={() => toggleSeverity(level)}
							className={`border rounded-lg py-2 text-sm font-medium cursor-pointer ${
								selectedSeverities.includes(level)
									? 'border-blue-600 bg-blue-50 text-blue-700'
									: 'border-gray-300 text-gray-600 hover:border-gray-400'
							}`}
						>
							{level}
						</button>
					))}
				</div>
			</div>

			<div className='flex justify-between items-center'>
				<button
					onClick={handleReset}
					className='text-sm text-blue-600 hover:underline cursor-pointer'
				>
					Reset
				</button>
				<button
					onClick={handleApply}
					className='bg-blue-600 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-blue-700 transition  cursor-pointer'
				>
					Apply
				</button>
			</div>
		</div>
	);
};

export default FilterPopup;
