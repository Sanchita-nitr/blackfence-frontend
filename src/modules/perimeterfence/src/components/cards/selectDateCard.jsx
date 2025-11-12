import * as React from 'react';
import { CalendarDays, X } from 'lucide-react';
import { Button } from '../ui/button';
import { Calendar } from '../ui/calendar';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';

function formatDate(date) {
	if (!date) return '';
	return date.toLocaleDateString('en-US', {
		day: '2-digit',
		month: 'long',
		year: 'numeric',
	});
}

function isValidDate(date) {
	return date instanceof Date && !isNaN(date.getTime());
}


const SelectDateCard = ({
	onClose,
	onDateChange,
	initialFrom,
	initialTo,
}) => {
	const [fromOpen, setFromOpen] = React.useState(false);
	const [toOpen, setToOpen] = React.useState(false);

	const [fromDate, setFromDate] = React.useState<Date | undefined>(initialFrom);
	const [toDate, setToDate] = React.useState<Date | undefined>(initialTo);

	const [fromMonth, setFromMonth] = React.useState<Date | undefined>(
		initialFrom || undefined
	);
	const [toMonth, setToMonth] = React.useState<Date | undefined>(
		initialTo || undefined
	);

	const [fromValue, setFromValue] = React.useState(
		initialFrom ? formatDate(initialFrom) : ''
	);
	const [toValue, setToValue] = React.useState(
		initialTo ? formatDate(initialTo) : ''
	);

	const [error, setError] = React.useState<string | null>(null);

	const cardRef = React.useRef<HTMLDivElement>(null);

	const validateDates = (from, to) => {
		if (from && to && from > to) {
			setError('From date must be before To date');
		} else {
			setError(null);
		}
	};

	const handleConfirm = () => {
		if (fromDate && toDate && !error && onDateChange) {
			onDateChange({ from: fromDate, to: toDate });
		}
		onClose?.();
	};

	const handleReset = () => {
		setFromDate(undefined);
		setToDate(undefined);
		setFromValue('');
		setToValue('');
		setFromMonth(undefined);
		setToMonth(undefined);
		setError(null);
		if (onDateChange) onDateChange(null);
	};

	React.useEffect(() => {
		const handleClickOutside = (event) => {
			const target = event.target;
			
			// Check if click is on a calendar popover
			const isCalendarClick = document.querySelector('[role="dialog"]')?.contains(target);
			
			if (
				cardRef.current &&
				!cardRef.current.contains(target) &&
				!isCalendarClick
			) {
				onClose?.();
			}
		};

		// Delay adding the listener to avoid immediate closure
		const timeoutId = setTimeout(() => {
			document.addEventListener('mousedown', handleClickOutside);
		}, 100);

		return () => {
			clearTimeout(timeoutId);
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [onClose]);

	return (
		<div
			ref={cardRef}
			className='relative flex flex-col gap-4 p-4 bg-white rounded shadow-md min-w-[300px] w-60 h-64'
			onClick={(e) => e.stopPropagation()}
		>
			<button
				className='absolute top-2 right-2 text-gray-500 hover:text-black cursor-pointer'
				onClick={onClose}
				aria-label='Close'
			>
				<X size={18} />
			</button>

			<div className='flex flex-col gap-2'>
				<Label htmlFor='from-date' className='px-1'>
					From
				</Label>
				<div className='relative flex gap-2'>
					<Input
						id='from-date'
						value={fromValue}
						placeholder='dd/mm/yyyy'
						className='bg-background pr-10'
						onChange={(e) => {
							setFromValue(e.target.value);
							const date = new Date(e.target.value);
							if (isValidDate(date)) {
								setFromDate(date);
								setFromMonth(date);
								validateDates(date, toDate);
							} else {
								setFromDate(undefined);
								validateDates(undefined, toDate);
							}
						}}
						onKeyDown={(e) => {
							if (e.key === 'ArrowDown') {
								e.preventDefault();
								setFromOpen(true);
							}
						}}
					/>
					<Popover open={fromOpen} onOpenChange={setFromOpen}>
						<PopoverTrigger asChild>
							<Button
								variant='ghost'
								className='absolute top-1/2 right-2 size-6 -translate-y-1/2'
								onClick={(e) => {
									e.stopPropagation();
								}}
							>
								<CalendarDays className='size-3.5' />
							</Button>
						</PopoverTrigger>
						<PopoverContent
							className='w-auto p-0 bg-white z-[9999] shadow-md border rounded-md'
							align='end'
							alignOffset={-8}
							sideOffset={10}
							onClick={(e) => e.stopPropagation()}
						>
							<Calendar
								mode='single'
								selected={fromDate}
								captionLayout='dropdown'
								month={fromMonth}
								onMonthChange={setFromMonth}
								onSelect={(date) => {
									if (date) {
										setFromDate(date);
										setFromValue(formatDate(date));
										validateDates(date, toDate);
										setFromOpen(false);
									}
								}}
							/>
						</PopoverContent>
					</Popover>
				</div>
			</div>

			<div className='flex flex-col gap-2'>
				<Label htmlFor='to-date' className='px-1'>
					To
				</Label>
				<div className='relative flex gap-2'>
					<Input
						id='to-date'
						value={toValue}
						placeholder='dd/mm/yyyy'
						className='bg-background pr-10'
						onChange={(e) => {
							setToValue(e.target.value);
							const date = new Date(e.target.value);
							if (isValidDate(date)) {
								setToDate(date);
								setToMonth(date);
								validateDates(fromDate, date);
							} else {
								setToDate(undefined);
								validateDates(fromDate, undefined);
							}
						}}
						onKeyDown={(e) => {
							if (e.key === 'ArrowDown') {
								e.preventDefault();
								setToOpen(true);
							}
						}}
					/>
					<Popover open={toOpen} onOpenChange={setToOpen}>
						<PopoverTrigger asChild>
							<Button
								variant='ghost'
								className='absolute top-1/2 right-2 size-6 -translate-y-1/2'
								onClick={(e) => {
									e.stopPropagation();
								}}
							>
								<CalendarDays className='size-3.5' />
							</Button>
						</PopoverTrigger>
						<PopoverContent
							className='w-auto p-0 bg-white z-[9999] shadow-md border rounded-md'
							align='end'
							alignOffset={-8}
							sideOffset={10}
							onClick={(e) => e.stopPropagation()}
						>
							<Calendar
								mode='single'
								selected={toDate}
								captionLayout='dropdown'
								month={toMonth}
								onMonthChange={setToMonth}
								onSelect={(date) => {
									if (date) {
										setToDate(date);
										setToValue(formatDate(date));
										validateDates(fromDate, date);
										setToOpen(false);
									}
								}}
							/>
						</PopoverContent>
					</Popover>
				</div>
			</div>

			{error && (
				<p className='text-sm text-red-600 font-medium px-1'>{error}</p>
			)}

			<div className='flex justify-between gap-4 mt-4'>
				<Button
					variant='outline'
					onClick={handleReset}
					className='bg-blue-500 text-white hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 rounded-md px-4 py-2 transition cursor-pointer'
				>
					Reset
				</Button>
				<Button
					variant='default'
					onClick={handleConfirm}
					disabled={!!error || !fromDate || !toDate}
					className='bg-blue-500 text-white hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 rounded-md px-4 py-2 transition cursor-pointer'
				>
					Confirm
				</Button>
			</div>
		</div>
	);
};

export default SelectDateCard;