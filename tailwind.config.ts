import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'dutch-blue': {
          50: '#e6ecf5',
          100: '#b3c3e0',
          200: '#809acc',
          300: '#4d71b7',
          400: '#2653a3',
          500: '#003082',
          600: '#002b75',
          700: '#002162',
          800: '#001a4f',
          900: '#001033',
        },
        'dutch-orange': {
          50: '#fdf0e6',
          100: '#f9d4b3',
          200: '#f4b880',
          300: '#f09c4d',
          400: '#ec8626',
          500: '#e17000',
          600: '#cb6500',
          700: '#a95400',
          800: '#874300',
          900: '#652f00',
        },
      },
    },
  },
  plugins: [],
}
export default config
