import React from "react";

const ResetButton= ({ onClick, isVisible }) => {
  if (!isVisible) return null;

  return (
    <button
      onClick={onClick}
      className="px-3 py-2 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors whitespace-nowrap"
    >
      Reset
    </button>
  );
};

export default ResetButton;
