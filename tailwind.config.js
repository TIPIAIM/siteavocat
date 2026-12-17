/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        aod: {
          navy: "#102A43",
          blue: "#002B5B",
          steel: "#486581",
          sky: "#87CEEB",
          accent: "#3492D0",
          ink: "#20364B",
          muted: "#5B6F82",
          surface: "#F7F9FC",
          border: "#DCE5ED",
        },
      },
      fontFamily: {
        sans: ["Helvetica55Roman", "Helvetica Neue", "Arial", "sans-serif"],
        display: ["Iowan Old Style", "Baskerville", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
