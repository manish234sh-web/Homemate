/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#E6E6FA', 
        secondary: '#9CA3AF', 
        background: '#F5F5DC', 
        surface: '#FFFFFF', 
        textDark: '#374151', 
        textLight: '#6B7280',
      }
    },
  },
  plugins: [],
}