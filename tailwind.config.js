/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1A3A52',
        secondary: '#2C5F7C',
        accent: '#C8A35F',
        background: '#FAF8F5',
        surface: '#F0EBE3',
        text: '#1F1F1F',
        muted: '#6B6B6B',
        border: '#E0D9CE',
      },
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Noto Nastaliq Urdu', 'serif'],
        ui: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.02em',
      },
      boxShadow: {
        'xl': '0 10px 30px rgba(26, 58, 82, 0.08)',
        '2xl': '0 20px 50px rgba(26, 58, 82, 0.12)',
      },
    },
  },
  plugins: [],
}
