import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import HomeRiskiestVendorsCard from './HomeRiskiestVendorsCard';
import { fetchVendorHeatmap } from '../../store/dashboard/reducer';
import HeatMapChart from '../graphs/HeatMapChart';
import { HeatMapInfo } from '../ui/banner';
import InfoIcon from '../ui/info';
import DashboardCardLayout from '../Layout/DashboardCardLayout';

const VendorRiskHeatMap = () => {
	const dispatch = useDispatch();
	const { data } = useSelector((state) => state.vendorHeatmap);

	// Fetch data once on component mount
	useEffect(() => {
		dispatch(fetchVendorHeatmap({})); // no filters applied
	}, [dispatch]);

	return (
		<DashboardCardLayout
			left={
				<>
					<div className='flex items-center justify-between px-5 py-4'>
						<h3 className='text-md font-semibold flex items-center whitespace-nowrap'>
							Top 10 Vendor At Risk
							<span className='relative group cursor-pointer'>
								<InfoIcon />
								<div className='absolute left-full top-1/2 transform -translate-y-1/2 ml-2 hidden group-hover:block z-10'>
									<HeatMapInfo />
								</div>
							</span>
						</h3>
					</div>

					<HeatMapChart data={data} />
				</>
			}
			right={<HomeRiskiestVendorsCard />}
			leftClass='w-3/4'
			rightClass='w-1/3'
			containerClass='h-[30rem]'
		/>
	);
};

export default VendorRiskHeatMap;
