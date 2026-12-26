/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f6ff',
          100: '#e0edff',
          200: '#c7dffe',
          300: '#9ec7fd',
          400: '#6ea6fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
        },
        purpleBrand: {
          500: '#9333ea',
          600: '#7e22ce',
          700: '#6b21a8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.07)',
        'glass-hover': '0 12px 40px 0 rgba(31, 38, 135, 0.15)',
        'purple-glow': '0 0 25px -5px rgba(147, 51, 234, 0.4)',
        'blue-glow': '0 0 25px -5px rgba(37, 99, 235, 0.4)'
      }
    },
  },
  plugins: [],
}
