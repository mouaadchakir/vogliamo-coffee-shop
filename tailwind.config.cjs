/******** Tailwind CSS configuration for Vogliamo Coffee Shop ********/

module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        coffee: {
          900: '#3B2A1A',
          800: '#2A1810',
          700: '#5A3B24',
          500: '#8C5A32',
        },
        cream: {
          50: '#F9F3E9',
          100: '#F3E5D0',
          200: '#E7D3B2',
        },
        latte: '#D6B18A',
        espresso: '#2A1810',
      },
      fontFamily: {
        heading: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 45px rgba(15, 8, 5, 0.18)',
      },
      backgroundImage: {
        'hero-coffee':
          "url('https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=1600')",
      },
    },
  },
  plugins: [],
};
