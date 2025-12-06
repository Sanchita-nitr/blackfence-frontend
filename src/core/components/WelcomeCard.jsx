import React from "react";

const WelcomeCard = ({ name }) => {
  return (
    <div className="max-w-sm mx-auto bg-white shadow-lg rounded-xl p-6 text-center">
      <div className="flex justify-center mb-4">
        <div className="bg-blue-100 rounded-full p-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-10 w-10 text-blue-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19V6l-2 2m0 0l-5-5 9 9m0 0l5 5-9-9zm0 0v8m0 0h8"
            />
          </svg>
        </div>
      </div>
      <h2 className="text-xl font-bold mb-2">Welcome {name}!</h2>

      <p className="text-gray-500 mb-6">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut l
      </p>
      <button className="bg-blue-600 text-white py-2 px-6 rounded-lg hover:bg-blue-700 transition">
        Get Started
      </button>
    </div>
  );
};

export default WelcomeCard;
