/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: "#101411",
        paper: "#F7F8F5",
        lime: "#00D68F",
        muted: "#737A74",
      },
      fontFamily: {
        sans: ["Arial", "Helvetica Neue", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 60px rgba(16, 20, 17, .08)",
      },
    },
  },
  plugins: [],
};
