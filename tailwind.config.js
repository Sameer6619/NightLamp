/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0f0f0f',
        accent: '#b9d3ff'
      },
      boxShadow: {
        glow: '0 0 20px rgba(185, 211, 255, 0.35)'
      }
    }
  },
  plugins: []
};
