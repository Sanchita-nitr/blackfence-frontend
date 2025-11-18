

function SelectedCountBanner({
	selectedCount,
	pageSize,
	totalVendors,
	isAllSelected = false,
	onClearSelection,
	onSelectAllAcrossPages,
}) {
	const allPageRowsSelected = selectedCount === pageSize;

	return (
		<div className='bg-[#F5F5F5] rounded-lg px-4 py-2 text-md text-[#797979] flex items-center justify-between mt-2'>
			{isAllSelected ? (
				<span>
					All <span className='font-semibold'>{totalVendors}</span> vendors in
					the Directory are selected.{' '}
					<button
						onClick={onClearSelection}
						className='text-blue-600 hover:underline ml-1 cursor-pointer'
					>
						Clear selection
					</button>
				</span>
			) : allPageRowsSelected ? (
				<span>
					All <strong>{selectedCount}</strong> vendors on this page are
					selected.{' '}
					{onSelectAllAcrossPages && (
						<button
							onClick={onSelectAllAcrossPages}
							className='text-blue-600 hover:underline ml-1 cursor-pointer'
						>
							Select all {totalVendors} vendors in the Directory
						</button>
					)}
				</span>
			) : (
				<span>
					<strong>{selectedCount}</strong> vendor
					{selectedCount !== 1 ? 's' : ''} on this page selected.
				</span>
			)}
		</div>
	);
}

export default SelectedCountBanner;
