import React from 'react';
import Navbar from '../ui/navbar';

const PageWrapper = ({
	children,
	className = '',
}) => {
	return (
		<div className='bg-gray-100'>
			{/* <Navbar /> */}
			<div className={`min-h-screen w-[90%] mx-auto ${className}`}>
				{children}
			</div>
		</div>
	);
};

export default PageWrapper;
