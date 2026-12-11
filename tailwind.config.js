/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // A wooden chess set: ebony for text, ivory for the page, walnut for
      // anything that should be pressed. "light" and "dark" are the two
      // square colours of the board.
      colors: {
        ink: "#1d1a16",
        slate1: "#2e2922",
        mist: "#f3ecdf",
        line: "#e0d4bf",
        accent: "#96602f",
        accentDark: "#774a22",
        warn: "#b45309",
        light: "#f0d9b5",
        dark: "#b58863",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Inter",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
