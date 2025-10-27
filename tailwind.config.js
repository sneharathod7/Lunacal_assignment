/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primaryDark: '#28292F',
        widgetBg: '#363C43',
        iconGray: 'rgba(64, 64, 64, 0.4)',
        textTertiary: '#969696',
        textInactive: 'rgba(255, 255, 255, 0.24)',
        textActive: '#FFFFFF',
        scrollbar: '#4A4E54',
        galleryBg: '#171717',
        arrowBg: 'rgba(255, 255, 255, 0.1)',
        arrowIcon: 'rgba(0, 0, 0, 0.2)'
      },
      borderRadius: {
        'card': '20px',
        'img': '16px',
        'pill': '24px',
      },
      boxShadow: {
        'outer-card': '0 8px 32px rgba(0,0,0,0.3)',
        'card-soft': '0 10px 30px rgba(9,10,22,0.16), 0 2px 6px rgba(9,10,22,0.04)',
        'neumorph': '8px 12px 24px rgba(0,0,0,0.55), -6px -6px 16px rgba(255,255,255,0.02)'
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
