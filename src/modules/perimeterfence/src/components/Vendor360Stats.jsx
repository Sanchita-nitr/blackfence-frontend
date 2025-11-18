import { useSelector } from 'react-redux';
import { StatCardWithIcon } from './ui/statCard';
import WarningOctagon from './ui/warningOctagon';
import FileLock from './ui/fileLock';
import ShieldWarning from './ui/shieldWarning';
import Radioactive from './ui/radioActive';
import DottedCalendar from './ui/dottedCalendar';
const Vendor360Stats= () => {
	const { data } = useSelector((state) => state.VendorDetails);
	return (
		<div className='py-1 flex flex-items-center gap-6'>
			<StatCardWithIcon
				title='Total Issues'
				value={data?.totalThreats}
				icon={<WarningOctagon />}
			/>
			<StatCardWithIcon
				title='Vulnerabilities'
				value={data?.breachEasmSplit?.easm}
				icon={<FileLock />}
			/>
			<StatCardWithIcon
				title='Credential Leaks'
				value={data?.breachEasmSplit?.breach}
				icon={<ShieldWarning />}
			/>
			<StatCardWithIcon
				title='Critical Issues'
				value={data?.totalCriticalThreats}
				icon={<Radioactive />}
			/>
			<StatCardWithIcon
				title='Last 30 Days'
				value={data?.totalThreats}
				icon={<DottedCalendar />}
			/>
		</div>
	);
};

export default Vendor360Stats;
