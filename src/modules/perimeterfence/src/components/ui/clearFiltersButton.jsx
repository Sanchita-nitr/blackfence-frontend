import React from 'react';

const ClearFiltersButton= ({
  onClick,
  className = '',
  label = 'Clear Filters',
}) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors whitespace-nowrap bg-white h-9 cursor-pointer ${className}`}
    >
      {label}
    </button>
  );
};

export default ClearFiltersButton;
