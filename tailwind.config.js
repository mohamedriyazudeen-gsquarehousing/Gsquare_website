// tailwind.config.js

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        red : '#f00',
        primary: "#2563eb",        // custom color
        secondary: "#9333ea",
        accent: "#f59e0b",
        custom : "#faf",
      },
      fontFamily: {
        manrope: ["var(--font-manrope)", "sans-serif"], // from next/font/google
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      spacing: {
        18: "4.5rem", // custom spacing value
      },
      fontSize : {
        big : '5px',
        medium:'',
        small: ''
      },
    },
  },
  plugins: [],
};
