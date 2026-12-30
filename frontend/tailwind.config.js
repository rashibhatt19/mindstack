/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: { extend: { colors: { ink: "#17213a", brand: "#6559e8", lilac: "#f0eeff", mist: "#f5f6fb" }, boxShadow: { soft: "0 12px 40px rgba(25, 35, 65, .07)" } } },
  plugins: [],
};
