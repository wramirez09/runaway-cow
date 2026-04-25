/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pink: { DEFAULT: "#ee3d8b", soft: "#fbd4e5" },
        lime: { DEFAULT: "#9bd142", soft: "#e4f1c5" },
        cream: "#f7f1e6",
        paper: "#fdfaf2",
        ink: { DEFAULT: "#141414", 2: "#3a3a3a" },
      },
      fontFamily: {
        sans: ['"Space Grotesk"', "system-ui", "sans-serif"],
        display: ['"Archivo Black"', "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        serif: ['"Fraunces"', "serif"],
      },
      maxWidth: {
        wrap: "1280px",
      },
      keyframes: {
        slide: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        pulse: {
          "70%": { boxShadow: "0 0 0 9px rgba(155,209,66,0)" },
          "100%": { boxShadow: "0 0 0 0 rgba(155,209,66,0)" },
        },
      },
      animation: {
        slide: "slide 38s linear infinite",
        pulse: "pulse 1.6s infinite",
      },
    },
  },
  plugins: [],
};
