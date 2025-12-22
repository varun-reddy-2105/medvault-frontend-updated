/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0D9488", // teal-600
          light: "#5EEAD4",
          dark: "#0F766E",
        },
        accent: {
          DEFAULT: "#0284C7",
          light: "#7DD3FC",
          dark: "#0369A1",
        },
        danger: "#DC2626",
        success: "#16A34A",
        warning: "#F59E0B",
        slateBg: "#020617",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 18px 45px rgba(15,23,42,0.45)",
      },
    },
  },
  plugins: [],
};
