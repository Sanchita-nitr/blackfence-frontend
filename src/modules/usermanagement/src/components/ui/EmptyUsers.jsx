import React from "react";

export default function EmptyUsers({ onAdd }) {
  return (
    <div className="w-full h-[650px] py-20 flex flex-col items-center justify-center">
      <div className="max-w-2xl text-center">
        <p className="text-sm text-gray-600">
          Creating a new client involves setting up a customer profile,
          collecting necessary information, and ensuring a structured onboarding
          process for smooth interaction and service delivery.
        </p>

        <div className="mt-6">
          <button
            type="button"
            onClick={onAdd}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md shadow-sm text-sm"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4v16m8-8H4"
              />
            </svg>
            Add New User
          </button>
        </div>
      </div>
    </div>
  );
}
