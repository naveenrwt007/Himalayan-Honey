/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'forest-green': '#1D2B1F',
        'honey-gold': '#D9A441',
        'cream': '#F6F1E7',
        'warm-brown': '#5A3E2B',
        'dark-forest': '#0F1810',
        'light-cream': '#FBF8F3',
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Poppins', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'honey-drip': 'honey-drip 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'honey-drip': {
          '0%': { transform: 'translateY(-10px)', opacity: '1' },
          '100%': { transform: 'translateY(10px)', opacity: '0' },
        }
      },
      boxShadow: {
        'luxury': '0 20px 40px rgba(0, 0, 0, 0.15)',
        'glow': '0 0 20px rgba(217, 164, 65, 0.3)',
      }
    },
  },
  plugins: [],
}
