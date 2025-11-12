/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import MultiSelectDropdown from './ui/multiSelectDropdown';
import { Box } from '@mui/material';
import SelectDateCard from './cards/selectDateCard';
import { CalendarDays } from 'lucide-react';
import { FormControl } from '@mui/material';
// import GroupByVendorButton from './ui/GroupByVendorButton';
import { CloseIcon } from './ui/closeIcon';


const ThreatInboxFilters= ({
	data,
	severities,
	threats,
	vendors,
	onSeverityChange,
	onThreatChange,
	onVendorChange,
	onFiltersChange,
	// groupByVendor,
	// onToggleGroupByVendor,
	onClose,
}) => {
	const [showDateSelector, setShowDateSelector] = React.useState(false);
	const [dateRange, setDateRange] = React.useState<{
		from,
		to
	} | null>(null);

	const handleSelectDate = () => setShowDateSelector(true);
	const handleCloseDateCard = () => setShowDateSelector(false);

	const notifyFilters = (
		updates
	) => {
		onFiltersChange({
			dateRange:
				updates.dateRange !== undefined ? updates.dateRange : dateRange,
		});
	};

	const handleDateChange = (range) => {
		setDateRange(range);
		setShowDateSelector(false);
		notifyFilters({ dateRange: range });
	};

	const formatDateRange = (range) => {
		if (!range) {
			return (
				<span className='flex items-center gap-2 text-sm text-gray-800'>
					<CalendarDays className='w-4 h-4' />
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
				<CalendarDays className='w-4 h-4' />
				{from} - {to}
			</span>
		);
	};

	// Filter severity list to only include allowed values
	const getAllowedSeverities = (severityList) => {
		const allowedSeverities = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFO', 'INFORMATIONAL'];
		return severityList
			.filter((severity) => 
				severity !== '' && 
				allowedSeverities.includes(severity.toUpperCase())
			)
			// Remove duplicates and sort by priority order
			.filter((severity, index, self) => 
				self.findIndex(s => s.toUpperCase() === severity.toUpperCase()) === index
			)
			.sort((a, b) => {
				const order = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'INFO', 'INFORMATIONAL'];
				return order.indexOf(a.toUpperCase()) - order.indexOf(b.toUpperCase());
			});
	};

	return (
		<>
			{onClose && (
				<div className='absolute top-2 right-2 z-50'>
					<CloseIcon onClick={onClose} />
				</div>
			)}
			{/* <GroupByVendorButton
				onClick={onToggleGroupByVendor}
				active={groupByVendor}
			/> */}
			<div className='relative z-50'>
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
					<div className='absolute top-full left-0 mt-2 z-50'>
						<SelectDateCard
							onClose={handleCloseDateCard}
							onDateChange={handleDateChange}
						/>
					</div>
				)}
			</div>
			<Box className='flex gap-4 items-center flex-wrap'>
				<Box className='flex gap-4 items-center flex-wrap'>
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

				{data?.uniqueThreatList && data.uniqueThreatList.length > 0 && (
					<MultiSelectDropdown
						label='Issue'
						value={threats}
						options={data.uniqueThreatList}
						onChange={onThreatChange}
						placeholder='Select issue types'
						width='180px'
						enableSearch={true}
					/>
				)}

				{data?.vendorList && data.vendorList.length > 0 && (
					<MultiSelectDropdown
						label='Vendor'
						value={vendors}
						options={data.vendorList}
						onChange={onVendorChange}
						placeholder='Select vendors'
						width='180px'
						maxHeight={300}
						maxWidth={300}
						enableSearch={true}
					/>
				)}
			</Box>
			</Box>
		</>
	);
};

export default ThreatInboxFilters;