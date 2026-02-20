/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#78350F',
          light: '#92400E',
          dark: '#451A03',
        },
        accent: {
          DEFAULT: '#FBBF24',
          light: '#FCD34D',
          dark: '#F59E0B',
        },
        surface: {
          DEFAULT: '#FEF3C7',
          dark: '#FDE68A',
        },
        pet: {
          orange: '#FB923C',
          pink: '#F472B6',
          blue: '#60A5FA',
          green: '#4ADE80',
          purple: '#A78BFA',
        }
      },
      fontFamily: {
        heading: ['Varela Round', 'sans-serif'],
        body: ['Nunito Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
