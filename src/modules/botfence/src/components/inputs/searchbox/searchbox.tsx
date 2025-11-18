export default function Searchbox() {
	return (
		<label
			htmlFor=''
			className='border border-[#566de154] rounded-md p-3 flex gap-2'
		>
			<img
				src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHZpZXdCb3g9IjAgMCAxOCAxOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTguMjUgMTQuMjVDMTEuNTYzNyAxNC4yNSAxNC4yNSAxMS41NjM3IDE0LjI1IDguMjVDMTQuMjUgNC45MzYyOSAxMS41NjM3IDIuMjUgOC4yNSAyLjI1QzQuOTM2MjkgMi4yNSAyLjI1IDQuOTM2MjkgMi4yNSA4LjI1QzIuMjUgMTEuNTYzNyA0LjkzNjI5IDE0LjI1IDguMjUgMTQuMjVaIiBzdHJva2U9IiM1NTU1NTUiIHN0cm9rZS13aWR0aD0iMC43NSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CjxwYXRoIGQ9Ik0xNS43NDk4IDE1Ljc0OThMMTIuNDg3MyAxMi40ODczIiBzdHJva2U9IiM1NTU1NTUiIHN0cm9rZS13aWR0aD0iMC43NSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo='
				alt=''
			/>
			<input
				type='text'
				className='border-none bg-transparent w-[36.5rem] outline-none focus:outline-none'
				placeholder='Search with keyword'
			/>
		</label>
	);
}
