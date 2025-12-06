import React from 'react';

export default function SectionHeader({ description, onAdd }) {
	return (
		<div className='flex flex-wrap items-start justify-between gap-4 mb-6'>
			<div>
				<p className='max-w-2xl text-sm text-slate-500'>{description}</p>
			</div>
			<button
				type='button'
				onClick={onAdd}
				className='flex items-center gap-2 px-3 py-2 text-sm font-semibold text-[#1E64C8] border rounded-lg border-[#1E64C8] bg-[#F5F5F5]'
			>
				+ Add
			</button>
		</div>
	);
}
