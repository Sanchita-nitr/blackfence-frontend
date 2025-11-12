import React from 'react';

const Pagination= ({
	from,
	to,
	totalRows,
	pageIndex,
	onPageChange,
}) => (
	<div className='flex items-center gap-2 text-md text-gray-600'>
		<span>{`${from} - ${to} of ${totalRows}`}</span>
		<button
			onClick={() => onPageChange(Math.max(pageIndex - 1, 0))}
			disabled={pageIndex === 0}
			className='p-2 text-4xl text-gray-400 hover:text-black disabled:opacity-30 disabled:cursor-not-allowed -mt-1 cursor-pointer'
			aria-label='Previous page'
		>
			‹
		</button>
		<button
			onClick={() => onPageChange(to < totalRows ? pageIndex + 1 : pageIndex)}
			disabled={to >= totalRows}
			className='p-2 text-4xl text-gray-400 hover:text-black disabled:opacity-30 disabled:cursor-not-allowed -mt-1 cursor-pointer'
			aria-label='Next page'
		>
			›
		</button>
	</div>
);

export default Pagination;
