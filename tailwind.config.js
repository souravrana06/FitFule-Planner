export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#16A765',
          dark: '#128C54',
          light: '#E8F8F0',
          soft: '#ECFDF5',
        },
        accent: {
          DEFAULT: '#FF8A24',
          dark: '#EA7510',
          light: '#FFF4EB',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F7F9FB',
          subtle: '#F1F5F9',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        display: ['Outfit', 'sans-serif']
      },
      boxShadow: {
        'soft': '0 10px 30px -10px rgba(15, 23, 42, 0.08)',
        'card': '0 4px 20px -2px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(15, 23, 42, 0.04)',
        'green-glow': '0 10px 25px -5px rgba(22, 167, 101, 0.25)',
        'orange-glow': '0 10px 25px -5px rgba(255, 138, 36, 0.30)',
      }
    },
  },
  plugins: [],
}
