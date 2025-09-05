/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ["./index.html", "./src/**/*.{html,js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: 'rgb(249 115 22)',
          50: '#FFF3E9',
          100: '#FFE2CC',
          200: '#FFC6A1',
          300: '#FFA16B',
          400: '#FF7E3B',
          500: '#F97316',
          600: '#DB5C0D',
          700: '#B5470B',
          800: '#8F390E',
          900: '#753110',
        },
        background: {
          light: '#ffffff',
          dark: '#0B1220',
        },
        surface: {
          light: '#f8fafc',
          dark: '#111827',
        },
        text: {
          light: '#0f172a',
          mutedLight: '#475569',
          dark: '#e5e7eb',
          mutedDark: '#9ca3af',
        },
      },
    },
  },
  plugins: [],
};

