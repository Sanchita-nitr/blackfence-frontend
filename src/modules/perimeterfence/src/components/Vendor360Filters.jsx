import React, { useState, useCallback } from 'react';
import { Box, FormControl } from '@mui/material';
import { CalendarDays } from 'lucide-react';
import SelectDateCard from './cards/selectDateCard';
import MultiSelectDropdown from './ui/multiSelectDropdown';
import ClearFiltersButton from './ui/clearFiltersButton';


const Vendor360Filters = ({
	data,
	dateRange: externalDateRange,
	severities,
	assets,
	onSeverityChange,
	onAssetChange,
	onFiltersChange,
	onApplyFilters,
	onClearFilters,
}) => {
	const [showDateSelector, setShowDateSelector] = useState(false);
	const [dateRange, setDateRange] = useState<{
		from,
		to
	} | null>(externalDateRange);

	const formatDateRange = useCallback(
		(range) => {
			if (!range) {
				return (
					<span className='flex items-center gap-2 text-sm text-gray-800'>
						<CalendarDays className='size-4' />
						Select Date
					</span>
				);
			}

			const from = range.from.toLocaleDateString('en-US', {
				month: 'short',
				day: 'numeric',
				year: 'numeric',
			});
			const to = range.to.toLocaleDateString('en-US', {
				month: 'short',
				day: 'numeric',
				year: 'numeric',
			});

			return (
				<span className='flex items-center gap-2 text-sm text-gray-800'>
					<CalendarDays className='size-4' />
					{from} - {to}
				</span>
			);
		},
		[]
	);

	const handleSelectDate = useCallback(() => setShowDateSelector(true), []);
	const handleCloseDateCard = useCallback(() => setShowDateSelector(false), []);

	const handleDateChange = useCallback(
		(range) => {
			setDateRange(range);
			setShowDateSelector(false);
			onFiltersChange({ dateRange: range });
		},
		[onFiltersChange]
	);

	const getAllowedSeverities = (severityList) => {
		const allowedSeverities = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFO', 'INFORMATIONAL'];
		return severityList
			.filter((severity) => 
				severity !== '' && 
				allowedSeverities.includes(severity.toUpperCase())
			)
			.filter((severity, index, self) => 
				self.findIndex(s => s.toUpperCase() === severity.toUpperCase()) === index
			)
			.sort((a, b) => {
				const order = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFO', 'INFORMATIONAL'];
				return order.indexOf(a.toUpperCase()) - order.indexOf(b.toUpperCase());
			});
	};

	const getFilteredAssets = (assetList) => {
		return assetList
			.filter((asset) => asset !== '')
			.filter((asset, index, self) => 
				self.findIndex(a => a === asset) === index
			);
	};

	return (
		<div className='flex gap-4 mb-4 items-center flex-wrap'>
			<div className='relative'>
				<Box sx={{ width: 250 }}>
					<FormControl fullWidth size='small'>
						<Box
							onClick={handleSelectDate}
							sx={{
								border: '1px solid #E4E4E4',
								borderRadius: '8px',
								padding: '8.5px 12px',
								fontSize: '0.875rem',
								color: 'rgba(0, 0, 0, 0.87)',
								cursor: 'pointer',
								backgroundColor: '#fff',
								display: 'flex',
								alignItems: 'center',
								gap: 1.5,
								width: 250,
								whiteSpace: 'nowrap',
								overflow: 'hidden',
								textOverflow: 'ellipsis',
								'&:hover': { borderColor: 'black' },
							}}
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
					<div className='absolute top-full left-0 z-50 mt-2'>
						<SelectDateCard 
							onClose={handleCloseDateCard} 
							onDateChange={handleDateChange} 
						/>
					</div>
				)}
			</div>

			{data?.severityList && getAllowedSeverities(data.severityList).length > 0 && (
				<MultiSelectDropdown
					label='Severity'
					value={severities}
					options={getAllowedSeverities(data.severityList)}
					onChange={onSeverityChange}
					placeholder='Select severity levels'
					width='180px'
				/>
			)}

			{data?.assetList && getFilteredAssets(data.assetList).length > 0 && (
				<MultiSelectDropdown
					label='Asset'
					value={assets}
					options={getFilteredAssets(data.assetList)}
					onChange={onAssetChange}
					placeholder='Select assets'
					width='180px'
					enableSearch={true}
				/>
			)}

			<div className='flex gap-2 ml-auto'>
				<ClearFiltersButton onClick={onClearFilters} />
				<button
    onClick={() =>
        onApplyFilters({
            dateRange,
            severities,
            assets
        })
    }
    className='px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer w-24 h-9'
>
    Apply
</button>

			</div>
		</div>
	);
};

export default Vendor360Filters;