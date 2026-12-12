/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        royal: {
          50: '#EEF3FF', 100: '#DCE6FF', 200: '#B9CDFF', 300: '#8EAEFF', 400: '#5A83FA',
          500: '#3366F7', 600: '#2457F5', 700: '#1B45D1', 800: '#1A3AA3', 900: '#18327F',
        },
        navy: { DEFAULT: '#0B1B3A', 700: '#1E2F52', 600: '#33466B', 500: '#52648A' },
        mist: '#F4F6FA',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
