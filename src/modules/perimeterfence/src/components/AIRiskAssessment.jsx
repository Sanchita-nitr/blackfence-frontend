import BlissIcon from './ui/bliss';

const AIRiskAssessment = () => (
	<div className='p-6 '>
		<h3 className='text-md leading-[24px] font-medium bg-gradient-to-r from-[#E157AF] to-[#1B59F8] text-transparent bg-clip-text flex items-center gap-2 mb-4'>
			<span>
				<BlissIcon />
			</span>
			AI Risk Assessment
		</h3>

		<div className='space-y-4'>
			{[1, 2, 3, 4].map((index) => (
				<div
					key={index}
					className='bg-gray-50 p-4 rounded-lg border border-gray-200'
				>
					<p className='text-sm text-gray-700 leading-relaxed'>
						Vendor shows repeated credential leaks (3 incidents in 2 months) and
						multiple exposed RDP endpoints. Likely high risk if providing IT
						outsourcing.
					</p>
				</div>
			))}
		</div>
	</div>
);

export default AIRiskAssessment;
