/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "Inter", "system-ui", "sans-serif"],
        serifItalic: ['"Instrument Serif"', "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "monospace"]
      },
      colors: {
        indigoGlow: "#4F46E5",
        indigoBright: "#6366F1",
        violetGlow: "#7C3AED"
      }
    }
  },
  plugins: []
};

