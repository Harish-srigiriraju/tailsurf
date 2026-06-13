/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        afacad: ['Afacad', 'sans-serif'],
        tajawal: ['Tajawal', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        'theme': {
          'primary': '#1976d2',
          'light': '#acf',
        }
      },
    },
  },
  plugins: [],
}
