/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        dm: ['DM Sans', 'sans-serif'],
      },
      colors: {
        bg: {
          DEFAULT: '#08080f',
          2: '#0e0e1a',
          3: '#13131f',
          4: '#1a1a2a',
        },
        accent: {
          DEFAULT: '#7c3aed',
          2: '#3b82f6',
          3: '#a855f7',
        },
        glass: {
          DEFAULT: 'rgba(255,255,255,0.04)',
          2: 'rgba(255,255,255,0.08)',
        },
        border: {
          DEFAULT: 'rgba(255,255,255,0.07)',
          2: 'rgba(255,255,255,0.12)',
        },
      },
      backgroundImage: {
        'gradient-accent': 'linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%)',
        'gradient-text': 'linear-gradient(135deg, #a855f7 0%, #3b82f6 100%)',
        'gradient-hero': 'linear-gradient(180deg, rgba(8,8,15,0.3) 0%, rgba(8,8,15,0.6) 60%, #08080f 100%)',
      },
      animation: {
        'float': 'float 8s ease-in-out infinite',
        'float-delayed': 'float 8s ease-in-out 4s infinite',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'scroll-line': 'scrollLine 1.8s ease-in-out infinite',
        'shimmer': 'shimmer 1.5s infinite',
        'fill-bar': 'fillBar 1.5s cubic-bezier(0.4,0,0.2,1) both',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-40px) scale(1.05)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(0.8)' },
        },
        scrollLine: {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
          '50%': { transform: 'scaleY(1)', transformOrigin: 'top' },
          '51%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        fillBar: {
          'from': { width: '0' },
          'to': { width: 'var(--fill-width)' },
        },
      },
      backdropBlur: {
        xs: '4px',
      },
    },
  },
  plugins: [],
}
