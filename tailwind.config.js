/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        grey: "#7398B3",
        orange: "#FF660A",
        black: "#002639",
        teal: "#2BD9C7",
      },
      fontSize: {
        12: "12px",
        13: "13px",
        14: "14px",
        16: "16px",
      },
      fontFamily: {
        sans: ["Arial", "sans-serif"],
        inter: ["Inter"],
      },
    },
  },
  plugins: [],
};
