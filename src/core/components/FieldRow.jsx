import React, { useRef, useState } from 'react';

const FieldRow = ({ field, value, inputProps = {}, error }) => {
	const fileRef = useRef(null);
	const [fileName, setFileName] = useState('');

	// no-op: we forward the register ref inside the input ref callback below

	function handleFileChange(e) {
		const files = e.target.files;
		const name = files && files.length ? files[0].name : '';
		setFileName(name);
		if (inputProps && typeof inputProps.onChange === 'function') {
			inputProps.onChange(e);
		}
	}
	if (field.variant === 'badge') {
		return (
			<div className='flex items-center justify-between px-4 py-3 bg-[#F3F3F3] border rounded-md '>
				<span className='text-sm font-semibold text-slate-700'>
					{field.label}
				</span>
				<div className='flex items-center gap-3'>
					<div className='flex items-center justify-center w-10 h-10 text-sm font-semibold text-blue-600 rounded-full bg-blue-50'>
						{value || '—'}
					</div>
					{field.action === 'upload' && (
						<div className='relative flex items-center gap-3'>
							<input
								{...inputProps}
								ref={(el) => {
									fileRef.current = el;
									if (inputProps && typeof inputProps.ref === 'function')
										inputProps.ref(el);
								}}
								type='file'
								onChange={handleFileChange}
								className='hidden'
								aria-label={field.label}
							/>
							<div className='flex items-center w-full h-12 px-4 rounded-xl bg-white border placeholder:text-[#AAAAAA]'>
								<span
									className={`text-sm ${
										fileName ? 'text-slate-700' : 'text-slate-400'
									}`}
								>
									{fileName || field.placeholder || 'Upload image'}
								</span>
								<svg
									xmlns='http://www.w3.org/2000/svg'
									className='w-5 h-5'
									fill='none'
									viewBox='0 0 24 24'
									stroke='currentColor'
								>
									<path
										strokeLinecap='round'
										strokeLinejoin='round'
										strokeWidth={2}
										d='M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M12 12V3m0 0l3.5 3.5M12 3 8.5 6.5'
									/>
								</svg>
							</div>
							<button
								type='button'
								onClick={() => fileRef.current && fileRef.current.click()}
								className='flex items-center justify-center ml-2 bg-white border rounded-lg h-9 w-9 border-slate-200 text-slate-500'
							></button>
						</div>
					)}
				</div>
			</div>
		);
	}

	return (
		<label className='flex flex-col gap-2 py-2 text-sm text-slate-600 sm:flex-row sm:items-center'>
			<span className='font-semibold text-slate-700 sm:w-56'>
				{field.label}
			</span>
			<div className='flex flex-col w-full gap-2'>
				<div className='flex items-center flex-1 gap-3'>
					{field.action === 'upload' ? (
						<div className='relative flex items-center w-full gap-3'>
							<input
								{...inputProps}
								ref={(el) => {
									fileRef.current = el;
									if (inputProps && typeof inputProps.ref === 'function')
										inputProps.ref(el);
								}}
								type='file'
								onChange={handleFileChange}
								className='hidden'
								aria-label={field.label}
							/>
							<div className='flex justify-between items-center w-full h-12 px-4 rounded-xl bg-white border placeholder:text-[#AAAAAA] cursor-pointer'>
								<span
									className={`text-sm ${
										fileName ? 'text-slate-700' : 'text-slate-400'
									}`}
								>
									{fileName || field.placeholder || 'Upload image'}
								</span>
								<button
									onClick={() => fileRef.current && fileRef.current.click()}
									type='button'
									className='flex items-center justify-center ml-2  border rounded-lg h-9 w-9 border-[#99C3FF] text-[#99C3FF]'
								>
									<svg
										xmlns='http://www.w3.org/2000/svg'
										className='w-5 h-5'
										fill='none'
										viewBox='0 0 24 24'
										stroke='currentColor'
									>
										<path
											strokeLinecap='round'
											strokeLinejoin='round'
											strokeWidth={2}
											d='M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M12 12V3m0 0l3.5 3.5M12 3 8.5 6.5'
										/>
									</svg>
								</button>
							</div>
							{/*  */}
						</div>
					) : (
						<input
							{...inputProps}
							type={field.type || 'text'}
							placeholder={field.placeholder}
							defaultValue={inputProps.defaultValue ?? value ?? ''}
							className='flex-1 w-full h-12 px-4 text-sm border rounded-xl placeholder:text-[#AAAAAA]  bg-white text-black focus:border-[#1E64C8] focus:outline-none focus:ring-2 focus:ring-blue-100 input--inset'
						/>
					)}
				</div>
				{error && (
					<div className='mt-1 text-xs text-red-600'>
						{error.message || error}
					</div>
				)}
			</div>
		</label>
	);
};

export default FieldRow;
