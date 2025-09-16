const config = {
  plugins: ["@tailwindcss/postcss"],
};

export default config;
module.exports = {
  darkMode: 'class', // or 'media'
  content: ['./pages/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
}
