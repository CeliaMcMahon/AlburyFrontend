/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        AlburyAqua: "#B8DDE1",
        AlburyNavy: "#002A3A",
        AlburyCoral: "#FF9F9F",
      },
      fontFamily: {
        sans: "roboto",
        neuton: "neuton",
      },
      boxShadow: {
        buttonShadow: '4px 4px 4px rgba(0, 0, 0, 0.2)',
      },
    },
  },
  plugins: [],
};
