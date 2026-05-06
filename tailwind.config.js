/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0a0a0f',
        surface: '#111118',
        border: '#1e1e2e',
        accent: '#3b82f6',
        muted: '#6b7280',
      },
    },
  },
  plugins: [],
}
