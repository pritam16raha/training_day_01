/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#0ea5e9', // tweak to your figma accent
          dark: '#1e40af'
        },
        surface: '#0b0b0b',   // page bg
        card: '#141414',      // section/card bg
        muted: '#9ca3af'      // secondary text
      },
      borderRadius: { xl: '1rem' }
    }
  },
  plugins: [],
}

