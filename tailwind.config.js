/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./src/modules/brandfence/src/**/*.{js,jsx,ts,tsx}", // your module path
  ],
  theme: {
    extend: {
      fontFamily: {
        roboto: ["Roboto", "sans-serif"],
      },
    },
  },
  safelist: [
    // These are the classes used dynamically in the bar chart
    "bg-blue-600",
    "bg-blue-700",
    "hover:bg-blue-700",
    "shadow-sm",
    // Optional: if you ever use other colors for bars
    // "bg-red-600", "bg-green-600", etc.
  ],
  plugins: [],
};