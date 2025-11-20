/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import { Search } from 'lucide-react';
import InfoIcon from '../ui/info';
import { ThreatInboxInfo } from '../ui/banner';
import { useSelector } from 'react-redux';
import ThreatInboxFilters from '../ThreatInboxFilters';
import ClearFiltersButton from '../ui/clearFiltersButton';

const ThreatInboxHeadercard = ({
	onFiltersChange,
	groupByVendor,
	onToggleGroupByVendor,
}) => {
	const { data } = useSelector((state) => state.allVendors);
	const [dateRange, setDateRange] = React.useState(null);
	const [severities, setSeverities] = React.useState(['Critical', 'High']);
	const [threats, setThreats] = React.useState([]);
	const [vendors, setVendors] = React.useState([]);
	const [searchQuery, setSearchQuery] = React.useState('');

	const [tempSeverities, setTempSeverities] = React.useState(['Critical', 'High']);
	const [tempThreats, setTempThreats] = React.useState([]);
	const [tempVendors, setTempVendors] = React.useState([]);
	const [tempDateRange, setTempDateRange] = React.useState(null);

	const notifyFilters = (
		updates
	) => {
		onFiltersChange({
			dateRange: updates.dateRange !== undefined ? updates.dateRange : dateRange,
			severities: updates.severities !== undefined ? updates.severities : severities,
			threats: updates.threats !== undefined ? updates.threats : threats,
			vendors: updates.vendors !== undefined ? updates.vendors : vendors,
			searchQuery: updates.searchQuery !== undefined ? updates.searchQuery : searchQuery,
		});
	};

		React.useEffect(() => {
		notifyFilters({ severities: ['Critical', 'High'] });
		setSeverities(['Critical', 'High']); 
	}, []);

	const handleSearchChange = (e) => {
		const value = e.target.value;
		setSearchQuery(value);
		notifyFilters({ searchQuery: value });
	};

	const handleApplyFilters = () => {
		setSeverities(tempSeverities);
		setThreats(tempThreats);
		setVendors(tempVendors);
		setDateRange(tempDateRange);
		notifyFilters({
			dateRange: tempDateRange,
			severities: tempSeverities,
			threats: tempThreats,
			vendors: tempVendors,
			searchQuery,
		});
	};

	const handleClearFilters = () => {
		setTempSeverities(['Critical', 'High']);
		setTempThreats([]);
		setTempVendors([]);
		setTempDateRange(null);

		setSeverities(['Critical', 'High']);
		setThreats([]);
		setVendors([]);
		setDateRange(null);
		setSearchQuery('');
		notifyFilters({
			dateRange: null,
			severities: ['Critical', 'High'],
			threats: [],
			vendors: [],
			searchQuery: '',
		});
	};

	const hasActiveFilters =
		dateRange !== null ||
		severities.length > 0 ||
		threats.length > 0 ||
		vendors.length > 0;

	return (
		<div className='flex flex-col items-center gap-6'>
			<div className='flex items-center justify-between mb-4 w-full'>
				<h3 className='text-md font-medium px-2 flex items-center gap-3'>
					All Vendors Issues
					<div className='relative group cursor-pointer'>
						<InfoIcon />
						<div className='absolute left-full top-1/2 transform -translate-y-1/2 ml-2 hidden group-hover:block z-[999]'>
							<ThreatInboxInfo />
						</div>
					</div>
				</h3>
				<div className='relative w-[417px] h-[36px]'>
					<Search className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500' />
					<input
						value={searchQuery}
						onChange={handleSearchChange}
						className='w-full h-full pl-9 pr-3 bg-gray-100 text-gray-900 rounded-[10px] focus:outline-none text-sm'
						placeholder='Search by vendor Name'
						aria-label='Search vendors'
					/>
				</div>
			</div>

			<div className='w-full flex px-1 gap-4 justify-between items-start'>
				<div className='flex gap-4 items-center flex-wrap'>
					<ThreatInboxFilters
						data={{
							severityList: data?.severityList || [],
							uniqueThreatList: data?.uniqueThreatList || [],
							vendorList: data?.vendorList || [],
						}}
						severities={tempSeverities}
						threats={tempThreats}
						vendors={tempVendors}
						onSeverityChange={setTempSeverities}
						onThreatChange={setTempThreats}
						onVendorChange={setTempVendors}
						onFiltersChange={(values) => setTempDateRange(values.dateRange)}
						groupByVendor={groupByVendor}
						onToggleGroupByVendor={onToggleGroupByVendor}
					/>

					<button
						className='px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer w-24 h-9'
						onClick={handleApplyFilters}
					>
						Apply
					</button>

					{hasActiveFilters && (
						<ClearFiltersButton onClick={handleClearFilters} />
					)}
				</div>
			</div>
		</div>
	);
};

export default ThreatInboxHeadercard;
