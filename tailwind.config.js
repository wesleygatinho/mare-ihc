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
        'espuma': '#f6fbfe',
        'cinza-texto': '#5f6b7a',
        'texto-forte': '#1c2b3a',
        'texto-medio': '#51657a',
        'texto-suave': '#8a97a6',
        'verde-sucesso': '#2a9d8f',
        'alerta': '#e76f51',
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        corpo: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(10, 37, 64, 0.06), 0 4px 12px rgba(10, 37, 64, 0.04)',
        'card-hover': '0 8px 28px rgba(10, 37, 64, 0.12)',
        glass: '0 4px 24px rgba(10, 37, 64, 0.08)',
        glow: '0 8px 32px rgba(0, 180, 216, 0.28)',
      },
      borderRadius: {
        xl: '12px',
        '2xl': '20px',
      },
      backgroundImage: {
        'gradiente-profundidade':
          'linear-gradient(180deg, #0a2540 0%, #0a3a5c 45%, #0077be 100%)',
        'gradiente-oceano': 'linear-gradient(135deg, #0077be 0%, #00b4d8 100%)',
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
        'onda-deslize': {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'flutuar': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'brilho-pulso': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.75' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
        'fade-in': 'fade-in 0.6s ease-out both',
        'onda-lenta': 'onda-deslize 18s linear infinite',
        'onda-media': 'onda-deslize 12s linear infinite',
        'flutuar': 'flutuar 6s ease-in-out infinite',
        'brilho-pulso': 'brilho-pulso 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
