/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./src/modules/brandfence/src/**/*.{js,jsx,ts,tsx}" // 👈 include modules
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
