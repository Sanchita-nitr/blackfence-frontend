import React from 'react';

export default function Sidebar({
	sections,
	activeId,
	setActiveId,
	canNavigateTo,
	completed,
}) {
	return (
		<aside className='w-full rounded-lg bg-[#E5E9EE] py-6 pl-4 md:w-72 '>
			<nav className='flex flex-col gap-6'>
				{sections.map((section) => {
					const locked = !canNavigateTo(section.id);
					const isActive = section.id === activeId;
					return (
						<button
							key={section.id}
							type='button'
							onClick={() => !locked && setActiveId(section.id)}
							disabled={locked}
							className={`relative flex items-center gap-3 w-full rounded-l-3xl px-4 py-3 text-left text-sm font-medium transition
 ${isActive ? 'bg-white  shadow-[0px_4px_4px_0px_#00000040]' : ''}${
								locked ? ' opacity-50 cursor-not-allowed' : ''
							}`}
						>
							<span
								className={`truncate ${
									isActive ? 'font-bold text-[#1E64C8]' : ''
								}`}
							>
								{section.label}
							</span>
						</button>
					);
				})}
			</nav>
		</aside>
	);
}
