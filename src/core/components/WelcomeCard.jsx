import React from 'react';

const WelcomeCard = ({ name }) => {
	return (
		<div className='max-w-sm p-6 mx-auto text-center bg-white shadow-lg rounded-xl'>
			<div className='flex justify-center mb-4'>
				<div className='p-4 bg-blue-100 rounded-full'>
					<svg
						xmlns='http://www.w3.org/2000/svg'
						className='w-10 h-10 text-blue-500'
						fill='none'
						viewBox='0 0 24 24'
						stroke='currentColor'
					>
						<path
							strokeLinecap='round'
							strokeLinejoin='round'
							strokeWidth={2}
							d='M9 19V6l-2 2m0 0l-5-5 9 9m0 0l5 5-9-9zm0 0v8m0 0h8'
						/>
					</svg>
				</div>
			</div>
			<h2 className='mb-2 text-xl font-bold'>Welcome {name}!</h2>

			<p className='mb-6 text-gray-500'>
				Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
				tempor incididunt ut l
			</p>
			<button
				className='px-6 py-2 text-white transition bg-blue-600 rounded-lg hover:bg-blue-700'
				onClick={() => {
					console.log('navigate');
				}}
			>
				Get Started
			</button>
		</div>
	);
};

export default WelcomeCard;
