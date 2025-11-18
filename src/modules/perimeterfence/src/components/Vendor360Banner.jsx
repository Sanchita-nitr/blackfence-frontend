import React, { useEffect } from 'react';
import SchieldCheck from './ui/schieldCheck';
import { Export } from './ui/exportbutton';
import Vendorstat from '../assets/vendorstat.png';
import { useDispatch, useSelector } from 'react-redux';
import { fetchVendorDetails } from '../store/dashboard/reducer';
import { useLocation } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Vendor360Banner = () => {
	const dispatch = useDispatch();
	const location = useLocation();
	const searchParams = new URLSearchParams(location.search);
	const vendor = searchParams.get('id') || 'Vendor';

	const { data, isLoading, error } = useSelector(
		(state) => state.VendorDetails
	);

	useEffect(() => {
		dispatch(
			fetchVendorDetails({
				offset: 0,
				limit: 10,
				vendorName: vendor,
			})
		);
	}, [vendor]);

	if (isLoading) {
		return (
			<div className='flex items-center justify-center h-screen'>
				<p className='text-lg text-gray-600'>Loading vendor data...</p>
			</div>
		);
	}

	if (error || !data) {
		return (
			<div className='flex items-center justify-center h-screen'>
				<div className='text-center'>
					<p className='text-lg text-red-600 mb-2'>
						{typeof error === 'string'
							? error
							: error?.message || 'No vendor data available'}
					</p>
				</div>
			</div>
		);
	}

	const getRiskRatingStyles = (rating) => {
		const styles = {
			Critical: { border: 'border-[#661E1C]', bg: 'bg-[#FBE8E8]', text: 'text-[#661E1C]' },
			High: { border: 'border-[#661E1C]', bg: 'bg-[#FBE8E8]', text: 'text-[#661E1C]' },
			Medium: { border: 'border-[#774614]', bg: 'bg-[#FCF395]', text: 'text-[#774614]' },
			Low: { border: 'border-[#096F1C]', bg: 'bg-[#D8FADE]', text: 'text-[#096F1C]' },
			Informational: { border: 'border-[#0369A1]', bg: 'bg-[#E0F2FE]', text: 'text-[#0369A1]' },
		};
		return styles[rating] || styles.Medium;
	};

	const formatDate = (dateString) => {
		const date = new Date(dateString);
		return (
			date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) +
			', ' +
			date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })
		);
	};

	const severityOrder = ['Critical', 'High', 'Medium', 'Low', 'Informational'];
	const overallThreat = data?.records?.length
		? severityOrder.find((level) => data.records.some((record) => record.severity === level)) || 'Medium'
		: 'Medium';

	const riskStyles = getRiskRatingStyles(overallThreat);

	const latestUpdate = data?.records?.length
		? (() => {
				const validDates = data.records.map((r) => r.date).filter((d) => !!d);
				if (!validDates.length) return 'N/A';
				const latest = new Date(Math.max(...validDates.map((d) => new Date(d).getTime())));
				return formatDate(latest.toISOString());
		  })()
		: 'N/A';

	const handleVendorThreats = () => {
		toast.success('Request sent successfully!');
	};

	const handleExportData = () => {
		try {
			const exportData = {
				vendorName: vendor,
				totalThreats: data?.records?.length || 0,
				overallThreat,
				latestUpdate,
				records: data?.records || [],
				exportedAt: new Date().toISOString(),
			};

			const jsonString = JSON.stringify(exportData, null, 2);
			const blob = new Blob([jsonString], { type: 'application/json' });
			const url = URL.createObjectURL(blob);
			const link = document.createElement('a');
			link.href = url;
			link.download = `${vendor}_data_${new Date().toISOString().split('T')[0]}.json`;
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
			URL.revokeObjectURL(url);
			toast.success('Data exported successfully!');
		} catch (error) {
			console.error('Export failed:', error);
			toast.error('Failed to export data. Please try again.');
		}
	};

	return (
		<div className='w-auto h-[120px] rounded-[10px] bg-white shadow-md flex items-center justify-between px-6'>
			<div className='flex gap-4'>
				<img
					src={Vendorstat}
					alt='Vendor 360 Stat'
					className='w-[72px] h-[72px] rounded-[10px] object-cover'
				/>
				<div className='flex flex-col'>
					<h3 className='text-xl font-bold'>{vendor}</h3>
					<div className='flex items-center gap-3 mt-1'>
						<p className='text-sm text-gray-500 font-medium'>Total Issues: {data?.records?.length || 0}</p>
						<p className='text-sm text-gray-500 font-medium'>Risk Rating:</p>
						<span
							className={`rounded-[10px] border ${riskStyles.border} ${riskStyles.bg} px-3 py-1 text-[14px] font-medium ${riskStyles.text}`}
						>
							{overallThreat}
						</span>
					</div>
				</div>
			</div>

			<div className='flex flex-col gap-4'>
				<p className='text-sm font-medium text-gray-500 text-right'>Latest Update: {latestUpdate}</p>
				<div className='flex items-center gap-4 flex-wrap'>
					<button
						className='flex items-center gap-2 rounded-[10px] border border-[#99C3FF] bg-[#FAFAFA] px-4 py-2 text-sm font-medium text-[#1E64C8] cursor-pointer'
						onClick={handleVendorThreats}
					>
						<SchieldCheck color='#1E64C8' />
						Mark Vendor Issues As Resolved
					</button>
					<button
						className='flex items-center gap-2 rounded-[10px] border border-[#99C3FF] bg-[#FAFAFA] px-4 py-2 text-sm font-medium text-[#1E64C8] cursor-pointer'
						onClick={handleExportData}
					>
						<Export color='#1E64C8' />
						Export data
					</button>
				</div>
				<ToastContainer position='top-right' autoClose={3000} />
			</div>
		</div>
	);
};

export default Vendor360Banner;
