import React from 'react';
import { Search as SearchIcon } from 'lucide-react';


const Search = ({ onSearch,className = '' }) => {
	const [searchQuery, setSearchQuery] = React.useState('');

	const handleSearchChange = (e) => {
		setSearchQuery(e.target.value);
		if (onSearch) onSearch(e.target.value);
	};

	return (
    <div className={`relative w-[417px] h-[36px] ${className}`}>
      <SearchIcon className='absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500' />
      <input
        value={searchQuery}
        onChange={handleSearchChange}
        className='w-full h-full pl-9 pr-3 text-gray-900 rounded-[10px] focus:outline-none text-sm'
        placeholder='Search by vendor Name'
      />
    </div>
	);
};

export default Search;
