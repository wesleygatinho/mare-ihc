/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'azul-profundo': '#0a2540',
        'azul-oceano': '#0077be',
        'turquesa': '#00b4d8',
        'verde-agua': '#90e0ef',
        'branco-areia': '#f8f9fa',
        'cinza-texto': '#5f6b7a',
        'verde-sucesso': '#2a9d8f',
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(10, 37, 64, 0.06), 0 4px 12px rgba(10, 37, 64, 0.04)',
        'card-hover': '0 8px 28px rgba(10, 37, 64, 0.12)',
      },
      borderRadius: {
        xl: '12px',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
        'fade-in': 'fade-in 0.6s ease-out both',
      },
    },
  },
  plugins: [],
}
