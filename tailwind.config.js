/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        royal: '#1E4ED8',
        slateBlue: '#3B4F66',
        silver: '#C7D2FE',
        mist: '#F5F7FB',
        charcoal: '#0F172A',
      },
      boxShadow: {
        soft: '0 20px 60px -20px rgba(30, 78, 216, 0.25)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
};
