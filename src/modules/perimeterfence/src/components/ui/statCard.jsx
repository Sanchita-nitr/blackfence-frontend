import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import StatBadge from './statBadge';
export const StatCard = ({ title, value, isLoading, breach = undefined, easm = undefined }) => (
	<div className='p-6 h-32 w-1/4 bg-white rounded-lg shadow-md flex flex-col gap-4'>
		<h3 className='text-[#002862] text-sm font-medium'>{title}</h3>
		<div className=' text-[2rem] text-[#002862] font-semibold flex items-center gap-4'>
			{isLoading ? <Skeleton width={60} height={28} /> : <>{value}</>}
			<StatBadge easmThreats={easm} breachThreats={breach} />
		</div>
	</div>
);

export const StatCardWithIcon = ({ title, value, icon }) => (
	<div className='px-4 py-6 h-32 w-1/5 bg-white rounded-lg shadow-md'>
		<h3 className='text-blue-900 text-md font-semibold'>{title}</h3>
		{icon}
		<p className='py-6 text-2xl text-blue-900 font-bold'>
			{value}
			<span className='text-sm font-normal align-sub px-2'>Issues</span>
		</p>
	</div>
);
