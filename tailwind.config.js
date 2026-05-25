/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          dark: '#111111',       // Deep solid black-gray
          slate: '#1A1A1A',      // Charcoal background
          grid: '#2C2C2C',       // Fine blueprint borders
          accent: '#D4AF37',     // Premium rich gold
          goldLight: '#E5C453',  // Hover bright gold
          cream: '#F4F1EA',      // Soft visual negative cream
          muted: '#8A8A8A',      // Architectural text slate
          lightGray: '#F9F9FB',  // Negative spaces
        }
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Playfair Display', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      backgroundImage: {
        'luxury-gradient': 'linear-gradient(135deg, #1A1A1A 0%, #111111 100%)',
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #AA7C11 100%)',
      },
      letterSpacing: {
        superwide: '0.25em',
        extreme: '0.4em'
      }
    },
  },
  plugins: [],
}
