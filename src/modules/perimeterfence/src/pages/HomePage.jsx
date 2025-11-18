import HomeThreatDistributionChartsCard from '../components/cards/HomeThreatDistributionChartsCard';
import VendorRiskHeatMap from '../components/cards/VendorRiskHeatMapCard';
import {
  fetchAttackDistributionStat,
  fetchVendorStat,
} from '../store/dashboard/reducer';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { StatCard } from '../components/ui/statCard';

const HomePage = () => {
  const { isLoading, data } = useSelector((state) => state.vendorStat);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchAttackDistributionStat());
    dispatch(fetchVendorStat());
  }, [dispatch]);

  return (
    <div className='flex flex-col gap-6 py-6'>
      <div className='flex flex-items-center gap-6'>
        <StatCard
          title='Total Vendors Monitored'
          value={data?.data.easm.totalVendorsMonitored}
          isLoading={isLoading}
        />
        <StatCard
          title='Vulnerabilities Identified'
          value={data?.data.easm.threatsIdentified}
          isLoading={isLoading}
        />
        <StatCard
          title='Vendors With Active Vulnerabilities'
          value={data?.data.easm.vendorsWithActiveThreads}
          easm={data?.data.easm.vendorsWithActiveThreads}
          breach={data?.data.breach.vendorsWithActiveThreads}
          isLoading={isLoading}
        />
        <StatCard
          title='Vendors With Critical Issues'
          value={data?.data.easm.criticalVendors}
          isLoading={isLoading}
        />
      </div>
      <VendorRiskHeatMap />
      <HomeThreatDistributionChartsCard />
    </div>
  );
};

export default HomePage;
