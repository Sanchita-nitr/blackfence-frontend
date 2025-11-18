import { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Vendor360Banner from '../components/Vendor360Banner';
import Vendor360Threats from '../components/Vendor360Threats';
import Vendor360Stats from '../components/Vendor360Stats';
import DataGridTable from '../components/ui/dataGridTable';
import VendorThreatDetailsCard from '../components/cards/VendorThreatDetailsCard';
import { fetchVendorDetails } from '../store/dashboard/reducer';
import { useLocation } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Export } from '../components/ui/exportbutton';
import SelectedCountBanner from '../components/SelectedCountBanner';
import ExportVendorData from '../components/cards/ExportVendorData';
import Vendor360Filters from '../components/Vendor360Filters';
import { vendor360columns } from '../lib/utils/tableColumnDef';

const VendorRisk360Page = () => {
	const dispatch = useDispatch();
	const [activeTab, setActiveTab] = useState('Overview');
	const [selectedRow, setSelectedRow] = useState(null);
	const [showDetails, setShowDetails] = useState(false);

	const { search } = useLocation();
	const params = new URLSearchParams(search);
	const vendorName = params.get('id') || '';

	const { data, isLoading } = useSelector((state) => state.VendorDetails);
	const [selectedRows, setSelectedRows] = useState(null);
	const [showExportModal, setShowExportModal] = useState(false);
	const [allSelected, setAllSelected] = useState(false);
	const pageSize = 10;
	const [dateRange, setDateRange] = useState(null);
	const [severities, setSeverities] = useState([]);
	const [assets, setAssets] = useState([]);

	const filterData = useMemo(() => {
		if (!data?.records) return { severityList: [], assetList: [] };

		const severitySet = new Set();
		const assetSet = new Set();

		data.records.forEach((record) => {
			if (record.severity) severitySet.add(record.severity);
			if (record.url) assetSet.add(record.url);
		});

		return {
			severityList: Array.from(severitySet),
			assetList: Array.from(assetSet),
		};
	}, [data]);

	const filteredRecords = useMemo(() => {
		if (!data?.records) return [];

		return data.records.filter((record) => {
			const matchesSeverity =
				severities.length === 0 || (record.severity && severities.includes(record.severity));
			const matchesAsset =
				assets.length === 0 || (record.url && assets.includes(record.url));
			const matchesDate =
				!dateRange ||
				!record.date ||
				(new Date(record.date) >= dateRange.from && new Date(record.date) <= dateRange.to);

			return matchesSeverity && matchesAsset && matchesDate;
		});
	}, [data, severities, assets, dateRange]);

	const handleApplyFilters = () => {
		console.log('Applying Overview filters:', { dateRange, severities, assets });
	};

	const handleClearFilters = () => {
		setDateRange(null);
		setSeverities([]);
		setAssets([]);
	};

	const handleFiltersChange = ({ dateRange: newDateRange }) => {
		setDateRange(newDateRange);
	};

	useEffect(() => {
		if (activeTab === 'Vulnerability' || activeTab === 'Credential Leaks') {
			const threatType = activeTab === 'Vulnerability' ? 'EASM' : 'BREACH';
			dispatch(
				fetchVendorDetails({
					offset: 0,
					limit: 50,
					vendorName,
					threatType,
				})
			);
		}
	}, [activeTab, dispatch, vendorName]);

	const handleRowClick = (rowData) => {
		setSelectedRow(rowData);
		setShowDetails(true);
	};

	const handleCloseDetails = () => {
		setShowDetails(false);
		setSelectedRow(null);
	};

	const handleExportSuccess = () => {
		toast.success('Vendor Data Export In Progress!');
	};

	if (isLoading && (activeTab === 'Vulnerability' || activeTab === 'Credential Leaks')) {
		return (
			<div className='flex items-center justify-center h-screen'>
				<p className='text-lg text-gray-600'>Loading vendor data...</p>
			</div>
		);
	}

	return (
		<div className='flex flex-col gap-6 py-6'>
			<div className='flex gap-8'>
				{['Overview', 'Vulnerability', 'Credential Leaks'].map((tab) => (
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
								? { borderBottom: '2px solid var(--Color-Blue-blue-600, #1E64C8)' }
								: { borderBottom: '2px solid transparent' }
						}
					>
						{tab}
					</button>
				))}
			</div>

			{activeTab === 'Overview' ? (
				<>
					<Vendor360Banner />
					<Vendor360Stats />

					<div className='h-full w-full bg-white rounded-lg shadow-md relative'>
						<div className='px-6 pt-4 pb-2 flex justify-between items-center'>
							<p className='text-xl font-semibold'>Current Open Issues</p>
						</div>

						<div className='px-6 mb-4'>
							<Vendor360Filters
								data={filterData}
								dateRange={dateRange}
								severities={severities}
								assets={assets}
								onSeverityChange={setSeverities}
								onAssetChange={setAssets}
								onFiltersChange={handleFiltersChange}
								onApplyFilters={handleApplyFilters}
								onClearFilters={handleClearFilters}
							/>
						</div>

						{selectedRows && selectedRows.length > 0 && (
							<>
								<div className='flex justify-center mb-2'>
									<SelectedCountBanner
										selectedCount={selectedRows.length}
										pageSize={pageSize}
										totalVendors={filteredRecords.length}
										onClearSelection={() => setSelectedRows([])}
										onSelectAllAcrossPages={() => setAllSelected(true)}
									/>
								</div>
								<div className='px-7 py-2'>
									<Export onClick={() => setShowExportModal(true)} />
								</div>
							</>
						)}
						<div className='overflow-x-auto p-6 h-full'>
							<DataGridTable
								enableSorting
								enableRowSelection
								data={filteredRecords}
								columns={activeTab === 'Overview' ? vendor360overviewcolumns : vendor360columns}
								onRowClick={handleRowClick}
								onGetSelectedRow={(rows) => {
									setSelectedRows(
										rows.map(
											(row, index) =>
												row._id || `${row.vendorName}-${row.url}-${row.severity}-${index}`
										)
									);
									if (rows.length === 0) setAllSelected(false);
								}}
							/>
						</div>
						<ToastContainer position='top-right' autoClose={3000} />
					</div>

					{showExportModal && (
						<ExportVendorData
							open={showExportModal}
							onClose={() => setShowExportModal(false)}
							selectedRows={selectedRows || []}
							isAllSelected={allSelected}
							onExportSuccess={handleExportSuccess}
						/>
					)}
				</>
			) : (
				<Vendor360Threats
					threatType={activeTab === 'Vulnerability' ? 'EASM' : 'BREACH'}
				/>
			)}

			{showDetails && selectedRow && (
				<VendorThreatDetailsCard
					onClose={handleCloseDetails}
					rowData={selectedRow}
				/>
			)}
		</div>
	);
};

export default VendorRisk360Page;
