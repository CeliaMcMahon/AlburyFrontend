/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        AlburyAqua: "#B8DDE1",
        AlburyNavy: "#002A3A",
      },
      fontFamily: {
        sans: "roboto",
        neuton: "neuton",
      },
    },
  },
  plugins: [],
};
