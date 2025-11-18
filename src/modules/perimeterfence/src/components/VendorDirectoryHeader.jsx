import React, { useMemo } from 'react';
import { Search } from 'lucide-react';
import InfoIcon from './ui/info';
import { VendorDirectoryInfo } from './ui/banner';
import debounce from 'lodash/debounce';

const VendorDirectoryHeader = ({
	searchTerm,
	onSearchChange,
}) => {
	const debouncedSearchChange = useMemo(
		() => debounce(onSearchChange, 500),
		[onSearchChange]
	);

	React.useEffect(() => {
		return () => {
			debouncedSearchChange.cancel();
		};
	}, [debouncedSearchChange]);

	return (
		<div className='flex items-center justify-between px-5 py-4'>
			<h3 className='text-md font-semibold flex items-center gap-2'>
				Vendor Directory
				<div className='relative group cursor-pointer'>
					<InfoIcon />
					<div className='absolute left-full top-1/2 transform -translate-y-1/2 ml-2 hidden group-hover:block z-[999]'>
						<VendorDirectoryInfo />
					</div>
				</div>
			</h3>
			<div className='relative w-[417px] h-[36px]'>
				<Search className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500' />
				<input
					value={searchTerm}
					onChange={(e) => debouncedSearchChange(e.target.value)}
					className='w-full h-full pl-9 pr-3 bg-gray-100 text-gray-900 rounded-[10px] focus:outline-none text-sm'
					placeholder='Search by vendor name'
					aria-label='Search vendors'
				/>
			</div>
		</div>
	);
};

export default VendorDirectoryHeader;
