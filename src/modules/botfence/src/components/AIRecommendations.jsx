import { Sparkles } from 'lucide-react';
import InfoTooltip from '../../../../core/components/InfoTip';

function AIRecommendations() {
	const recommendations = [
		'Force password resets for 200 employees exposed in malware logs.',
		'40% of leaks also appear in credential stuffing attempts in @BotFence',
		'Malware logs indicate a high prevalence of infections on devices running an outdated version of Java Runtime Environment (JRE).',
		'Analysis of the leaked "Autofill" data suggests a high number of users storing weak or default passwords for critical services.',
		'95% of the compromised hosts are located in the Bangalore office network (VLAN 10.x.x.x)',
		'Force password resets for 200 employees exposed in malware logs.',
		'40% of leaks also appear in credential stuffing attempts in @BotFence',
	];

	return (
		<div className='font-inter '>
			<div className='flex items-center'>
				<Sparkles className='w-4 h-4 text-purple-600' />
				<h2 className='text-sm font-semibold text-purple-600 flex items-center gap-2'>
					AI Recommendations
					<InfoTooltip text="Top URLs targeted by bot traffic" />
				</h2>
			</div>

			<div className='space-y-3 max-h-[25rem] overflow-y-auto py-4'>
				{recommendations.map((rec, index) => (
					<div
						key={index}
						className='p-4 border-2 rounded-md shadow-sm bg-gray-50'
					>
						<p className='italic leading-5 tracking-normal font-inter text-semibold text-md'>
							{rec}
						</p>
					</div>
				))}
			</div>
		</div>
	);
}

export default AIRecommendations;
