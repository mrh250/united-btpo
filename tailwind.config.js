// tailwind.config.js
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",       // App Router pages
    "./components/**/*.{js,ts,jsx,tsx}",// Components
    "./data/**/*.{js,ts,jsx,tsx}",      // If you use classes in data files
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1A387F',  // example deep blue
        primaryLight: '#3E5DBF',
        secondary: '#ffffff',
        accent: '#F5F7FA',   // very light gray background
        darkText: '#1F2937', // almost black
        unitedyellow: "#ECD100",
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
};
  