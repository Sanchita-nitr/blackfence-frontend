/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRiskyVendorStat } from '../../store/dashboard/reducer';
import { UpArrow, DownArrow, EqualIcon } from '../ui/arrows';
import InfoIcon from '../ui/info';
import { RiskiestVendorInfo } from '../ui/banner';
import { Link } from 'react-router-dom';

const changeConfig = {
  up: { icon: <UpArrow />, bgColor: 'bg-[#FEE2E2]' },
  down: { icon: <DownArrow />, bgColor: 'bg-[#D1FAE5]' },
  equal: { icon: <EqualIcon />, bgColor: 'bg-[#FEF3C7]' },
};

const HomeRiskiestVendorsCard = () => {
  const dispatch = useDispatch();
  const { data } = useSelector((state) => state.riskyVendorStat);

  useEffect(() => {
    dispatch(fetchRiskyVendorStat());
  }, [dispatch]);

  return (
    <div className='flex flex-col'>
      <div className='flex items-center justify-between px-5 py-2.5'>
        <h3 className='text-base font-semibold flex items-center'>
          Top 5 Riskiest Vendors
          <span>
            <div className='relative group cursor-pointer'>
              <InfoIcon />
              <div className='absolute left-full top-1/2 transform -translate-y-1/2 ml-2 hidden group-hover:block z-10'>
                <RiskiestVendorInfo />
              </div>
            </div>
          </span>
        </h3>
      </div>

      <div className='px-5 pb-4 h-[27rem]'>
        {data
          ?.slice()
          .sort((a, b) => b.totalThreats - a.totalThreats)
          .map((vendor, index) => {
            const changeType = vendor?.change || 'up';
            const config = changeConfig[changeType];

            return (
              <Link
                to={`/vendor-risk-360?id=${encodeURIComponent(
                  vendor.vendorName
                )}`}
                key={vendor?.vendorName}
                className='flex items-start justify-between py-2 border-b border-gray-200 last:border-none'
              >
                <div className='flex items-start gap-3 flex-1'>
                  <div className='w-7 h-7 rounded-full border border-[#99C3FF] bg-[#E6F2FF] text-[#0066CC] text-sm flex items-center justify-center font-medium mt-0.5'>
                    {index + 1}
                  </div>
                  <div className='flex-1'>
                    <p className='text-base text-[#282828] font-medium mb-1'>
                      {vendor.vendorName}
                    </p>
                    <p className='text-[#797979] text-sm font-medium whitespace-nowrap'>
                      {vendor.totalThreats} critical Credential leaks in last 30 days
                    </p>
                  </div>
                </div>
                <div className='flex items-center gap-1 ml-4'>
                  <p className='font-bold text-base text-[#282828] whitespace-nowrap'>
                    {vendor.totalThreats} Issues
                  </p>
                  <div
                    className={`w-8 h-6 rounded-full flex items-center justify-center ${config.bgColor}`}
                  >
                    <span className='size-4 flex items-center justify-center'>
                      {config.icon}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
      </div>
    </div>
  );
};

export default HomeRiskiestVendorsCard;
