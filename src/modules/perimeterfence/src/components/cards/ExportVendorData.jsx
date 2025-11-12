import { useState } from 'react';
import {
	Dialog,
	DialogTitle,
	DialogContent,
	DialogActions,
	IconButton,
	Button,
	FormControl,
	FormLabel,
	RadioGroup,
	FormControlLabel,
	Radio,
	Typography,
	Box,
} from '@mui/material';
import { Export } from '../ui/exportbutton';
import { CloseIcon } from '../ui/closeIcon';
import { useDispatch } from 'react-redux';
import { fetchReportGenerate } from '../../store/report/reducer';


export default function ExportVendorData({
  open,
  onClose,
  selectedRows,
  isAllSelected,
  onExportSuccess,
}) {
	const [content, setContent] = useState('vulnerabilities-threats');
	const [format, setFormat] = useState('csv');
	const [dateRange, setDateRange] = useState('7days');
	const dispatch = useDispatch();

	const handleExport = () => {	
		dispatch(
			fetchReportGenerate({
				vendorList: selectedRows,
				isAll: isAllSelected,
			})
		);
		onClose(); 
		onExportSuccess?.(); 
	};

	return (
		<>
			<Dialog
				open={open}
				onClose={onClose}
				maxWidth='sm'
				fullWidth
				PaperProps={{ sx: { borderRadius: 2 } }}
			>
				<DialogTitle
					sx={{
						display: 'flex',
						justifyContent: 'space-between',
						alignItems: 'center',
						pb: 2,
					}}
				>
					<Typography variant='h6' component='div' sx={{ fontWeight: 500 }}>
						Export Vendor Data
					</Typography>
					<IconButton
						edge='end'
						color='inherit'
						onClick={onClose}
						aria-label='close'
						sx={{ color: 'text.secondary' }}
					>
						<CloseIcon />
					</IconButton>
				</DialogTitle>

				<DialogContent dividers sx={{ py: 3 }}>
					<Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
						<Box sx={{ display: 'flex', gap: 2 }}>
							<Box sx={{ minWidth: 200 }}>
								<FormLabel
									component='legend'
									sx={{ fontWeight: 600, color: 'text.primary', mb: 0.5 }}
								>
									Content
								</FormLabel>
								<Typography variant='body2' color='text.secondary'>
									Select what to export
								</Typography>
							</Box>
							<FormControl component='fieldset' sx={{ flex: 1 }}>
								<RadioGroup
									value={content}
									onChange={(e) => setContent(e.target.value)}
								>
									<FormControlLabel
										value='vulnerabilities-threats'
										control={<Radio />}
										label='Export Vulnerabilities and Breach Threats'
									/>
									<FormControlLabel
										value='vulnerabilities'
										control={<Radio />}
										label='Export Vulnerabilities Only'
									/>
									<FormControlLabel
										value='threats'
										control={<Radio />}
										label='Export Breach Threats Only'
									/>
								</RadioGroup>
							</FormControl>
						</Box>

						<Box sx={{ display: 'flex', gap: 2 }}>
							<Box sx={{ minWidth: 200 }}>
								<FormLabel
									component='legend'
									sx={{ fontWeight: 600, color: 'text.primary', mb: 0.5 }}
								>
									Format
								</FormLabel>
								<Typography variant='body2' color='text.secondary'>
									Select the export format
								</Typography>
							</Box>
							<FormControl component='fieldset' sx={{ flex: 1 }}>
								<RadioGroup
									value={format}
									onChange={(e) => setFormat(e.target.value)}
								>
									<FormControlLabel value='csv' control={<Radio />} label='CSV' />
									{/* <FormControlLabel value='json' control={<Radio />} label='JSON' /> */}
								</RadioGroup>
							</FormControl>
						</Box>

						<Box sx={{ display: 'flex', gap: 2 }}>
							<Box sx={{ minWidth: 200 }}>
								<FormLabel
									component='legend'
									sx={{ fontWeight: 600, color: 'text.primary', mb: 0.5 }}
								>
									Date
								</FormLabel>
								<Typography variant='body2' color='text.secondary'>
									Select date range
								</Typography>
							</Box>
							<FormControl component='fieldset' sx={{ flex: 1 }}>
								<RadioGroup
									value={dateRange}
									onChange={(e) => setDateRange(e.target.value)}
								>
									<FormControlLabel
										value='7days'
										control={<Radio />}
										label='Last 7 days'
									/>
									<FormControlLabel
										value='30days'
										control={<Radio />}
										label='Last 30 days'
									/>
									<FormControlLabel
										value='90days'
										control={<Radio />}
										label='Last 90 days'
									/>
									{/* <FormControlLabel
										value='custom'
										control={<Radio />}
										label='Custom date selection'
									/> */}
								</RadioGroup>
							</FormControl>
						</Box>
					</Box>
				</DialogContent>

				<DialogActions>
					<Button
						variant='contained'
						onClick={handleExport}
						sx={{ textTransform: 'none' }}
						className='w-28'
					>
						<Export color='white' />
						Export
					</Button>
				</DialogActions>
			</Dialog>
		</>
	);
}