
/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          primary: {
            50: '#fef2f2',
            100: '#fee2e2',
            200: '#fecaca',
            300: '#fca5a5',
            400: '#f87171',
            500: '#ef4444',
            600: '#510f30',
            700: '#450d29',
            800: '#3a0b22',
            900: '#2d081a'
          },
          secondary: {
            50: '#F9E1D9',
            100: '#f5d0c3',
            200: '#f0bfad',
            300: '#ebae97',
            400: '#e69d81',
            500: '#e18c6b',
            600: '#dc7b55',
            700: '#d76a3f',
            800: '#d25929',
            900: '#cd4813'
          }
        }
      },
    },
    plugins: [],
  }
