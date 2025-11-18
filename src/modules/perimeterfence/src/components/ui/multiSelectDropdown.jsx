/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useMemo, useState } from 'react';
import {
	Box,
	FormControl,
	InputLabel,
	Select,
	MenuItem,
	Checkbox,
	ListItemText,
	TextField,
	InputAdornment,
} from '@mui/material';
import { Search as SearchIcon } from 'lucide-react';

const defaultSelectStyles = {
	height: '36px',
	'& .MuiOutlinedInput-notchedOutline': {
		borderColor: '#E4E4E4',
		borderRadius: '8px',
	},
	'&:hover .MuiOutlinedInput-notchedOutline': {
		borderColor: '#000',
	},
	'&.Mui-focused .MuiOutlinedInput-notchedOutline': {
		borderColor: '#1976d2',
	},
};

const getMenuProps = (maxHeight, maxWidth) => ({
	PaperProps: {
		style: {
			maxHeight,
			maxWidth: maxWidth || 150,
		},
	},
	anchorOrigin: {
		vertical: 'bottom',
		horizontal: 'left',
	},
	transformOrigin: {
		vertical: 'top',
		horizontal: 'left',
	},
});

const MultiSelectDropdown = ({
	label,
	value,
	options,
	onChange,
	placeholder,
	disabled = false,
	width = '200px',
	height = '36px',
	emptyMessage = 'No options available',
	maxHeight = 300,
	maxWidth = 150,
	sx = {},
	className = '',
	enableSearch = false,
}) => {
	const [searchQuery, setSearchQuery] = useState('');

	const labelId = useMemo(
		() => `${label.toLowerCase().replace(/\s+/g, '-')}-label`,
		[label]
	);
	const selectId = useMemo(
		() => `${label.toLowerCase().replace(/\s+/g, '-')}-select`,
		[label]
	);

	const placeholderText = placeholder || `Select ${label.toLowerCase()}`;

	const filteredOptions = useMemo(() => {
		if (!enableSearch || !searchQuery) return options;
		return options.filter((option) =>
			option.toLowerCase().includes(searchQuery.toLowerCase())
		);
	}, [options, searchQuery, enableSearch]);

	const handleChange = (event) => {
		const selectedValue = event.target.value;
		onChange(selectedValue);
	};

	const renderValue = (selected) => {
		if (selected.length === 0) return '';
		return selected.join(', ');
	};

	const mergedStyles = {
  ...defaultSelectStyles,
  height,
  ...(value.length > 0 && {
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: '#1976d2', // Bright blue border
      borderWidth: '2px', // Thicker border
      boxShadow: '0 0 6px rgba(25, 118, 210, 0.4)', // Soft blue glow
    },
    '&:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: '#1565c0',
      boxShadow: '0 0 8px rgba(25, 118, 210, 0.5)',
    },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: '#1565c0',
      boxShadow: '0 0 10px rgba(25, 118, 210, 0.6)',
    },
  }),
  ...sx,
};


	const handleSearchChange = (e) => {
		e.stopPropagation();
		setSearchQuery(e.target.value);
	};

	const handleSearchClick = (e) => {
		e.stopPropagation();
	};

	return (
		<Box className={className} sx={{ width }}>
			<FormControl fullWidth size='small' disabled={disabled}>
				<InputLabel id={labelId}>{label}</InputLabel>
				<Select
					labelId={labelId}
					id={selectId}
					multiple
					value={value}
					onChange={handleChange}
					label={label}
					renderValue={renderValue}
					MenuProps={getMenuProps(maxHeight, maxWidth || 150)}
					sx={mergedStyles}
					onClose={() => setSearchQuery('')}
				>
					{enableSearch && (
						<MenuItem
							disableRipple
							onKeyDown={(e) => e.stopPropagation()}
							onClick={handleSearchClick}
							sx={{
								'&:hover': { backgroundColor: 'transparent' },
								cursor: 'default',
								position: 'sticky',
								top: 0,
								backgroundColor: 'white',
								zIndex: 1,
								borderBottom: '1px solid #E4E4E4',
							}}
						>
							<TextField
								size='small'
								placeholder={`Search ${label.toLowerCase()}...`}
								value={searchQuery}
								onChange={handleSearchChange}
								onClick={handleSearchClick}
								fullWidth
								InputProps={{
									startAdornment: (
										<InputAdornment position='start'>
											<SearchIcon className='w-4 h-4 text-gray-500' />
										</InputAdornment>
									),
								}}
								sx={{
									'& .MuiOutlinedInput-root': {
										height: '32px',
									},
								}}
							/>
						</MenuItem>
					)}

					<MenuItem value='' disabled>
						<em>{placeholderText}</em>
					</MenuItem>

					{filteredOptions.length === 0 && (
						<MenuItem value='' disabled>
							<em>{searchQuery ? 'No results found' : emptyMessage}</em>
						</MenuItem>
					)}

					{filteredOptions.map((option) => (
						<MenuItem key={option} value={option}>
							<Checkbox checked={value.indexOf(option) > -1} />
							<ListItemText primary={option} />
						</MenuItem>
					))}
				</Select>
			</FormControl>
		</Box>
	);
};

export default MultiSelectDropdown;