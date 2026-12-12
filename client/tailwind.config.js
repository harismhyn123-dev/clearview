/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1A1615",
        accent: "#D4AF37",
        "accent-hover": "#B8972E",
        "accent-light": "#F5E9BE",
        "bg-light": "#FAF8F5",
        "bg-dark": "#120F0E",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
