export default {
  content: ['./index.html','./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: { oswald: ['Oswald','sans-serif'], inter: ['Inter','sans-serif'] },
      colors: {
        brand: { DEFAULT:'#059669', dark:'#065F46', light:'#ECFDF5' },
        dark: '#111827',
      }
    }
  },
  plugins: []
}
