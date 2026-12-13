/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Every colour is a variable, set per theme in styles/globals.css, so
      // the same page can appear in either competition's own design.
      colors: {
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        slate1: "rgb(var(--c-slate1) / <alpha-value>)",
        mist: "rgb(var(--c-mist) / <alpha-value>)",
        line: "rgb(var(--c-line) / <alpha-value>)",
        accent: "rgb(var(--c-accent) / <alpha-value>)",
        accentDark: "rgb(var(--c-accent-dark) / <alpha-value>)",
        light: "rgb(var(--c-light) / <alpha-value>)",
        dark: "rgb(var(--c-dark) / <alpha-value>)",
        warn: "#b45309",
      },
      // Crisp corners for chess, very round ones for mother and baby.
      borderRadius: {
        lg: "var(--r-lg)",
        xl: "var(--r-xl)",
        "2xl": "var(--r-2xl)",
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
