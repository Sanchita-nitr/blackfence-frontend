/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react';
import { Download, ChevronRight, ChevronLeft } from 'lucide-react';

const VendorThreatDetailsCard = ({
	onClose,
	rowData,
}) => {
	const [showAllMetadata, setShowAllMetadata] = useState(false);

	// Use rowData for display, fallback to static if not provided
	const vendorName = rowData?.vendorName || 'CloudTech Solutions';
	const threatType = rowData?.typeOfAttack || 'Credential Compromise';
	const severity = rowData?.severity || 'Critical';
	const detectionDate = rowData?.date
		? new Date(rowData.date).toLocaleString()
		: 'Sept 27 2025, 7:45';
	const vulnerability = rowData?.vulnerability || 'e@gmail.com';
	const ipAddress = rowData?.ipAddress || 'Malware / Credential Exfiltration';
	const remediation = rowData?.remediation || 'Dark Web Monitoring';
	const cardRef = React.useRef<HTMLDivElement>(null);

	React.useEffect(() => {
	const handleClickOutside = (event) => {
		if (cardRef.current && !cardRef.current.contains(event.target)) {
		onClose?.(); 
		}
	};

	document.addEventListener('mousedown', handleClickOutside);

	return () => {
		document.removeEventListener('mousedown', handleClickOutside);
	};
	}, [onClose]);

	return (
		<div ref={cardRef} className='fixed top-0 right-0 h-full w-[600px] bg-white shadow-2xl z-50 overflow-visible animate-slide-in border-l border-gray-200'>
			<button
				onClick={onClose}
				className='absolute -left-17 top-1/2 -translate-y-1/2 w-28 h-24 bg-white/80 rounded-l-full shadow-lg flex items-center justify-center bg-hover:bg-gray-50 transition-colors border border-r-0 border-gray-200 z-10 cursor-pointer'
				aria-label='Close panel'
				style={{
					clipPath: "path('M70,0 Q-10,56 70,112 L70,0 Z')",
				}}
			>
				<ChevronLeft className='h-10 w-10 py-2 px-1' />
			</button>

			<div className='px-6 py-4 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white z-10'>
				<h1 className='text-xl font-semibold text-gray-900'>{vendorName}</h1>
				<div className='flex gap-2'>
					{/* <button className='flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-blue-600 bg-white border border-blue-600 rounded-md hover:bg-blue-50 transition-colors'>
						<svg
							width='16'
							height='16'
							viewBox='0 0 16 16'
							fill='none'
							xmlns='http://www.w3.org/2000/svg'
						>
							<path
								d='M14.25 0.125H1.75C1.41848 0.125 1.10054 0.256696 0.866116 0.491116C0.631696 0.725537 0.5 1.04348 0.5 1.375V5.75C0.5 9.86875 2.49375 12.3648 4.16641 13.7336C5.96797 15.207 7.76016 15.707 7.83828 15.7281C7.9457 15.7573 8.05898 15.7573 8.16641 15.7281C8.24453 15.707 10.0344 15.207 11.8383 13.7336C13.5063 12.3648 15.5 9.86875 15.5 5.75V1.375C15.5 1.04348 15.3683 0.725537 15.1339 0.491116C14.8995 0.256696 14.5815 0.125 14.25 0.125ZM14.25 5.75C14.25 8.64609 13.1828 10.9969 11.0781 12.7359C10.1619 13.4904 9.11996 14.0775 8 14.4703C6.89469 14.0843 5.86558 13.5077 4.95938 12.7664C2.82969 11.0242 1.75 8.66406 1.75 5.75V1.375H14.25V5.75ZM4.43281 8.06719C4.31554 7.94991 4.24965 7.79085 4.24965 7.625C4.24965 7.45915 4.31554 7.30009 4.43281 7.18281C4.55009 7.06554 4.70915 6.99965 4.875 6.99965C5.04085 6.99965 5.19991 7.06554 5.31719 7.18281L6.75 8.61641L10.6828 4.68281C10.7409 4.62474 10.8098 4.57868 10.8857 4.54725C10.9616 4.51583 11.0429 4.49965 11.125 4.49965C11.2071 4.49965 11.2884 4.51583 11.3643 4.54725C11.4402 4.57868 11.5091 4.62474 11.5672 4.68281C11.6253 4.74088 11.6713 4.80982 11.7027 4.88569C11.7342 4.96156 11.7503 5.04288 11.7503 5.125C11.7503 5.20712 11.7342 5.28844 11.7027 5.36431C11.6713 5.44018 11.6253 5.50912 11.5672 5.56719L7.19219 9.94219C7.13414 10.0003 7.06521 10.0464 6.98934 10.0778C6.91346 10.1093 6.83213 10.1255 6.75 10.1255C6.66787 10.1255 6.58654 10.1093 6.51066 10.0778C6.43479 10.0464 6.36586 10.0003 6.30781 9.94219Z'
								fill='#1E64C8'
							/>
						</svg>
						Resolve
					</button> */}
					<button
						className='flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-blue-600 bg-white border border-blue-600 rounded-md hover:bg-gray-50 transition-colors'
						onClick={() => {
							if (!rowData) return;
							const blob = new Blob([JSON.stringify(rowData, null, 2)], {
								type: 'application/json',
							});
							const url = URL.createObjectURL(blob);
							const a = document.createElement('a');
							a.href = url;
							a.download = `${rowData.vendorName}.json`;
							document.body.appendChild(a);
							a.click();
							document.body.removeChild(a);
							URL.revokeObjectURL(url);
						}}
					>
						<Download className='w-4 h-4' />
						Export
					</button>
				</div>
			</div>
			<div className='px-6 py-4 bg-gray-50 border-b border-gray-200 rounded-lg ml-5 mr-6 mt-6'>
				<h2 className='text-sm font-semibold text-gray-700 mb-2'>
					Info Summary
				</h2>
				<p className='text-sm text-gray-600 leading-relaxed'>
					{rowData?.Threatdescription}
				</p>
			</div>
			<div className='px-6 py-4 border-b border-gray-200'>
				<div className='space-y-3 mb-4'>
					<div className='flex'>
						<div className='w-36 text-sm text-gray-600'>Vulnerability</div>
						<div className='flex-1 text-sm font-medium text-gray-900'>
							{vulnerability}
						</div>
					</div>

					{
						<div className='flex'>
							<div className='w-36 text-sm text-gray-600'>IP Address</div>
							<div className='flex-1 text-sm font-medium text-gray-900'>
								{ipAddress}
							</div>
						</div>
					}

					<div className='flex'>
						<div className='w-36 text-sm text-gray-600'>Detection Date</div>
						<div className='flex-1 text-sm font-medium text-gray-900'>
							{detectionDate}
						</div>
					</div>
				</div>

				<button
					onClick={() => setShowAllMetadata(!showAllMetadata)}
					className='flex items-center justify-between w-full text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors py-2'
				>
					<span>View More Metadata</span>
					<ChevronRight
						className={`w-4 h-4 transition-transform ${
							showAllMetadata ? 'rotate-90' : ''
						}`}
					/>
				</button>

				{showAllMetadata && (
					<div className='mt-4 pt-4 border-t border-gray-200 space-y-3'>
						<div className='flex'>
							<div className='w-36 text-sm text-gray-600'>Threat Type</div>
							<div className='flex-1 text-sm text-gray-900'>{threatType}</div>
						</div>
						<div className='flex'>
							<div className='w-36 text-sm text-gray-600'>Severity</div>
							<div className='flex-1'>
								<span className='inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800'>
									{severity}
								</span>
							</div>
						</div>
						<div className='flex'>
							<div className='w-36 text-sm text-gray-600'>Remediation</div>
							<div className='flex-1 text-sm text-gray-900'>{remediation}</div>
						</div>
					</div>
				)}
			</div>

			{/* <div className='px-6 py-6'>
				<h2 className='text-sm font-semibold text-gray-700 mb-4'>Evidence</h2>
				<div className='grid grid-cols-2 gap-4'>
					{[1, 2, 3].map((item) => (
						<div
							key={item}
							className='bg-gray-100 rounded-lg border border-gray-300 flex items-center justify-center hover:shadow-md transition-shadow cursor-pointer'
						>
							<div className='text-center'>
								<div className='w-12 h-12 mx-auto mb-2 shadow-sm flex items-center justify-center'>
									<AlertCircle className='w-6 h-6 text-gray-400' />
								</div>
								<p className='text-xs text-gray-500'>Evidence {item}</p>
							</div>
						</div>
					))}
				</div>
			</div> */}

			<style>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
		</div>
	);
};

export default VendorThreatDetailsCard;
