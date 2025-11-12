// import DashboardCardLayout from '@/components/Layout/DashboardCardLayout';
import DashboardCardLayout from '../Layout/DashboardCardLayout';
import { DistributionChartsInfo } from '../ui/banner';
import InfoIcon from '../ui/info';
// import HomeAIinsightsCard from '@/components/cards/HomeAIinsightsCard';
import ThreatbySeverityGraph from '../graphs/ThreatbySeverityGraph';
import ThreatsByTypeGraph from '../graphs/ThreatByTypeGraph';
const TwoColumnGraphLayout = ({ leftTitle, leftContent, rightTitle, rightContent }) => (
	<div className='flex flex-col md:flex-row items-start sm:px-6 pb-6'>
		<div className='flex flex-col gap-2 w-full md:w-1/2'>
			<h1 className='text-md sm:text-md font-medium'>{leftTitle}</h1>
			<div className='px-2 sm:px-5'>{leftContent}</div>
		</div>
		<div className='hidden md:block w-px bg-gray-300 self-stretch'></div>
		<div className='flex flex-col gap-2 w-full md:w-1/2'>
			<h1 className='text-md sm:text-md font-medium px-4'>{rightTitle}</h1>
			<div className='px-4'>{rightContent}</div>
		</div>
	</div>
);

const HomeDistributionChartsCard = () => {
	return (
		<DashboardCardLayout
			left={
				<>
					<div className='flex flex-col sm:flex-row items-start sm:items-center justify-between px-4 sm:px-5 py-4 gap-3'>
						<h3 className='text-md sm:text-md font-medium flex items-center gap-2'>
							Distribution Charts
							<span>
								<div className='relative group cursor-pointer'>
									<InfoIcon />
									<div className='absolute left-full top-1/2 transform -translate-y-1/2 ml-2 hidden group-hover:block z-10'>
										<DistributionChartsInfo />
									</div>
								</div>
							</span>
						</h3>
					</div>
					<TwoColumnGraphLayout
						leftTitle='Issues by Severity'
						leftContent={<ThreatbySeverityGraph />}
						rightTitle='Vulnerabilities by Type'
						rightContent={<ThreatsByTypeGraph />}
					/>
				</>
			}
			right={<></>}
			leftClass='w-full lg:w-3/4'
			rightClass='w-full lg:w-1/3'
			containerClass='min-h-[27rem]'
		/>
	);
};

export default HomeDistributionChartsCard;
