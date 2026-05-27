/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ['Orbitron', 'Rajdhani', 'system-ui', 'sans-serif'],
        rajdhani: ['Rajdhani', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
