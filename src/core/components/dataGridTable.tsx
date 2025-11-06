import React, { useEffect, useMemo, useState } from 'react';
import {
	flexRender,
	getCoreRowModel,
	getSortedRowModel,
	useReactTable,
	type ColumnDef,
	type ColumnFiltersState,
	type Row,
	type SortingState,
} from '@tanstack/react-table';

interface DataGridTableProps<T> {
	enableRowSelection?: boolean;
	groupByVendor?: boolean; // add this prop
	onVendorGroupClick?: (vendorName: string) => void;
	onRowClick?: (row: T) => void;
	enableSorting?: boolean;
	data: T[];
	columns: ColumnDef<T>[];
	onGetSelectedRow?: (selectedRows: T[]) => void;
}

export function IndeterminateCheckbox({
	indeterminate,
	className = '',
	...rest
}: { indeterminate?: boolean } & React.HTMLProps<HTMLInputElement>) {
	const ref = React.useRef<HTMLInputElement>(null!);

	React.useEffect(() => {
		if (typeof indeterminate === 'boolean') {
			ref.current.indeterminate = !rest.checked && indeterminate;
		}
	}, [ref, indeterminate, rest.checked]);

	return (
		<input
			type='checkbox'
			ref={ref}
			className={`${className} cursor-pointer w-4 h-4 px-2`}
			{...rest}
		/>
	);
}

// Sorting arrow SVG
function SortArrow({ direction }: { direction: 'asc' | 'desc' | false }) {
	return (
		<svg
			width='18'
			height='18'
			viewBox='0 0 18 18'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
			style={{
				verticalAlign: 'middle',
				marginLeft: 4,
			}}
		>
			<path
				d='M8.27279 11.9775C8.32509 12.0297 8.36658 12.0918 8.39489 12.16C8.4232 12.2283 8.43777 12.3015 8.43777 12.3754C8.43777 12.4494 8.4232 12.5226 8.39489 12.5908C8.36658 12.6591 8.32509 12.7212 8.27279 12.7734L6.02279 15.0234C5.97055 15.0757 5.90851 15.1172 5.84023 15.1455C5.77194 15.1738 5.69875 15.1884 5.62482 15.1884C5.5509 15.1884 5.47771 15.1738 5.40942 15.1455C5.34113 15.1172 5.2791 15.0757 5.22686 15.0234L2.97686 12.7734C2.92459 12.7211 2.88314 12.6591 2.85485 12.5908C2.82657 12.5225 2.81201 12.4494 2.81201 12.3754C2.81201 12.3015 2.82657 12.2283 2.85485 12.1601C2.88314 12.0918 2.92459 12.0297 2.97686 11.9775C3.0824 11.8719 3.22556 11.8126 3.37482 11.8126C3.44873 11.8126 3.52192 11.8272 3.5902 11.8555C3.65849 11.8838 3.72053 11.9252 3.77279 11.9775L5.06232 13.2677V3.37544C5.06232 3.22626 5.12159 3.08318 5.22708 2.9777C5.33257 2.87221 5.47564 2.81294 5.62482 2.81294C5.77401 2.81294 5.91708 2.87221 6.02257 2.9777C6.12806 3.08318 6.18732 3.22626 6.18732 3.37544V13.2677L7.47686 11.9775C7.5291 11.9252 7.59113 11.8837 7.65942 11.8554C7.72771 11.8271 7.8009 11.8125 7.87482 11.8125C7.94875 11.8125 8.02194 11.8271 8.09023 11.8554C8.15851 11.8837 8.22055 11.9252 8.27279 11.9775ZM15.0228 5.22747L12.7728 2.97747C12.7206 2.92517 12.6585 2.88369 12.5902 2.85538C12.5219 2.82707 12.4487 2.8125 12.3748 2.8125C12.3009 2.8125 12.2277 2.82707 12.1594 2.85538C12.0911 2.88369 12.0291 2.92517 11.9769 2.97747L9.72686 5.22747C9.62131 5.33302 9.56201 5.47618 9.56201 5.62544C9.56201 5.77471 9.62131 5.91786 9.72686 6.02341C9.8324 6.12896 9.97556 6.18826 10.1248 6.18826C10.2741 6.18826 10.4172 6.12896 10.5228 6.02341L11.8123 4.73318V14.6254C11.8123 14.7746 11.8716 14.9177 11.9771 15.0232C12.0826 15.1287 12.2256 15.1879 12.3748 15.1879C12.524 15.1879 12.6671 15.1287 12.7726 15.0232C12.8781 14.9177 12.9373 14.7746 12.9373 14.6254V4.73318L14.2269 6.02341C14.3324 6.12896 14.4756 6.18826 14.6248 6.18826C14.7741 6.18826 14.9172 6.12896 15.0228 6.02341C15.1283 5.91786 15.1876 5.77471 15.1876 5.62544C15.1876 5.47618 15.1283 5.33302 15.0228 5.22747Z'
				fill='#6B6B6B'
				opacity={direction ? 1 : 0.5}
			/>
			<path
				d='M8.27279 11.9775C8.32509 12.0297 8.36658 12.0918 8.39489 12.16C8.4232 12.2283 8.43777 12.3015 8.43777 12.3754C8.43777 12.4494 8.4232 12.5226 8.39489 12.5908C8.36658 12.6591 8.32509 12.7212 8.27279 12.7734L6.02279 15.0234C5.97055 15.0757 5.90851 15.1172 5.84023 15.1455C5.77194 15.1738 5.69875 15.1884 5.62482 15.1884C5.5509 15.1884 5.47771 15.1738 5.40942 15.1455C5.34113 15.1172 5.2791 15.0757 5.22686 15.0234L2.97686 12.7734C2.92459 12.7211 2.88314 12.6591 2.85485 12.5908C2.82657 12.5225 2.81201 12.4494 2.81201 12.3754C2.81201 12.3015 2.82657 12.2283 2.85485 12.1601C2.88314 12.0918 2.92459 12.0297 2.97686 11.9775C3.0824 11.8719 3.22556 11.8126 3.37482 11.8126C3.44873 11.8126 3.52192 11.8272 3.5902 11.8555C3.65849 11.8838 3.72053 11.9252 3.77279 11.9775L5.06232 13.2677V3.37544C5.06232 3.22626 5.12159 3.08318 5.22708 2.9777C5.33257 2.87221 5.47564 2.81294 5.62482 2.81294C5.77401 2.81294 5.91708 2.87221 6.02257 2.9777C6.12806 3.08318 6.18732 3.22626 6.18732 3.37544V13.2677L7.47686 11.9775C7.5291 11.9252 7.59113 11.8837 7.65942 11.8554C7.72771 11.8271 7.8009 11.8125 7.87482 11.8125C7.94875 11.8125 8.02194 11.8271 8.09023 11.8554C8.15851 11.8837 8.22055 11.9252 8.27279 11.9775Z'
				fill={direction === 'desc' ? '#033884' : '#6B6B6B'}
				opacity={direction === 'desc' ? 1 : 0.5}
			/>
			<path
				d='M15.0228 5.22747L12.7728 2.97747C12.7206 2.92517 12.6585 2.88369 12.5902 2.85538C12.5219 2.82707 12.4487 2.8125 12.3748 2.8125C12.3009 2.8125 12.2277 2.82707 12.1594 2.85538C12.0911 2.88369 12.0291 2.92517 11.9769 2.97747L9.72686 5.22747C9.62131 5.33302 9.56201 5.47618 9.56201 5.62544C9.56201 5.77471 9.62131 5.91786 9.72686 6.02341C9.8324 6.12896 9.97556 6.18826 10.1248 6.18826C10.2741 6.18826 10.4172 6.12896 10.5228 6.02341L11.8123 4.73318V14.6254C11.8123 14.7746 11.8716 14.9177 11.9771 15.0232C12.0826 15.1287 12.2256 15.1879 12.3748 15.1879C12.524 15.1879 12.6671 15.1287 12.7726 15.0232C12.8781 14.9177 12.9373 14.7746 12.9373 14.6254V4.73318L14.2269 6.02341C14.3324 6.12896 14.4756 6.18826 14.6248 6.18826C14.7741 6.18826 14.9172 6.12896 15.0228 6.02341C15.1283 5.91786 15.1876 5.77471 15.1876 5.62544C15.1876 5.47618 15.1283 5.33302 15.0228 5.22747Z'
				fill={direction === 'asc' ? '#033884' : '#6B6B6B'}
				opacity={direction === 'asc' ? 1 : 0.5}
			/>
		</svg>
	);
}

function DataGridTable<T>({
	data,
	enableRowSelection = false,
	enableSorting = false,
	// groupByVendor = false,
	// onVendorGroupClick,
	onRowClick,
	columns,
	onGetSelectedRow,
}: DataGridTableProps<T>) {
	const [sorting, setSorting] = useState<SortingState>([]);
	const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
	const [rowSelection, setRowSelection] = useState({});
	// const [selectedRowId, setSelectedRowId] = useState('');

	const enhancedColumns = useMemo<ColumnDef<T>[]>(() => {
		const selectionColumn: ColumnDef<T> = {
			id: 'select',
			header: ({ table }) =>
				table && (
					<IndeterminateCheckbox
						checked={table.getIsAllRowsSelected()}
						indeterminate={table.getIsSomeRowsSelected()}
						onChange={table.getToggleAllRowsSelectedHandler()}
					/>
				),
			cell: ({ row }) => (
				<div>
					<IndeterminateCheckbox
						checked={row.getIsSelected()}
						indeterminate={row.getIsSomeSelected()}
						onChange={row.getToggleSelectedHandler()}
						disabled={!row.getCanSelect()}
					/>
				</div>
			),
			enableSorting: false,
			enableGlobalFilter: false,
			meta: { align: 'center' },
		};
		return enableRowSelection ? [selectionColumn, ...columns] : columns;
	}, [columns]);
	const onRowSelect = (row: Row<T>) => {
		if (onRowClick) {
			onRowClick(row.original);
			// setSelectedRowId(row.id);
		}
	};
	const table = useReactTable<T>({
		data: data ? data : [],
		columns: enhancedColumns,
		state: { sorting, columnFilters, rowSelection },
		enableSorting: enableSorting,
		enableRowSelection: enableRowSelection,
		getCoreRowModel: getCoreRowModel(),
		getSortedRowModel: getSortedRowModel(),
		onColumnFiltersChange: setColumnFilters,
		onRowSelectionChange: setRowSelection,
		onSortingChange: setSorting,
	});
	useEffect(() => {
		if (onGetSelectedRow && enableRowSelection && data) {
			const selectedRows = table
				.getSelectedRowModel()
				.rows.map((row) => row.original);
			onGetSelectedRow(selectedRows);
		}
	}, [rowSelection]);
	useEffect(() => {
		setRowSelection({});
	}, [data]);
	return (
		<table className='w-full overflow-x-auto'>
			<thead className='bg-gray-50 border-b border-gray-200'>
				{table.getHeaderGroups().map((headerGroup) => (
					<tr key={headerGroup.id}>
						{headerGroup.headers.map((header) => (
							<th
								key={header.id}
								colSpan={header.colSpan}
								className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer select-none '
								onClick={
									header.column.getCanSort()
										? header.column.getToggleSortingHandler()
										: undefined
								}
							>
								<div className='flex gap-1 items-center'>
									{header.isPlaceholder
										? null
										: flexRender(
												header.column.columnDef.header,
												header.getContext()
										  )}
									{/* Sorting indicator */}
									{header.column.getCanSort() && (
										<SortArrow
											direction={
												header.column.getIsSorted() === false
													? false
													: header.column.getIsSorted() === 'asc'
													? 'asc'
													: 'desc'
											}
										/>
									)}
								</div>
							</th>
						))}
					</tr>
				))}
			</thead>
			<tbody className='bg-white divide-y divide-gray-200 cursor-pointer'>
				{table.getRowModel().rows.length === 0 ? (
					<tr>
						<td
							colSpan={
								table.getAllColumns().length + (enableRowSelection ? 1 : 0)
							}
							className='px-4 py-12 text-center text-gray-500'
						>
							No reports available
						</td>
					</tr>
				) : (
					table.getRowModel().rows.map((row) => {
						// const rowData = row.original;

						// if (groupByVendor && rowData?.__group) {
						// 	return (
						// 		<tr
						// 			key={`group-${rowData.vendorName}`}
						// 			className='cursor-pointer hover:bg-gray-200 transition-colors'
						// 			onClick={() => onVendorGroupClick?.(rowData.vendorName)}
						// 		>
						// 			<td
						// 				colSpan={
						// 					row.getVisibleCells().length +
						// 					(enableRowSelection ? 1 : 0)
						// 				}
						// 			></td>
						// 		</tr>
						// 	);
						// }

						return (
							<tr
								key={row.id}
								className={`transition-all duration-200 hover:scale-y-[1.02] hover:shadow-md hover:bg-gray-50 cursor-pointer ${
									row.getIsSelected()
										? 'bg-[#ECF4FF] scale-y-[1.02] shadow-md'
										: ''
								}`}
								onClick={() => onRowSelect(row)}
							>
								{row.getVisibleCells().map((cell) => (
									<td key={cell.id} className='px-4 py-4 whitespace-nowrap'>
										{flexRender(cell.column.columnDef.cell, cell.getContext())}
									</td>
								))}
							</tr>
						);
					})
				)}
			</tbody>
		</table>
	);
}

export default DataGridTable;
