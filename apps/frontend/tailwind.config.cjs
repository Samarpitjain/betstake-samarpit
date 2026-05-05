/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Surface system (dark-first)
        void: '#0D0D0F',
        surface: {
          1: '#111114',
          2: '#16161A',
          3: '#1C1C22',
          4: '#25252D',
        },
        // Primary — Electric Violet
        primary: {
          DEFAULT: '#7C3AED',
          light: '#A855F7',
          glow: '#BD9DFF',
          dim: '#8A4CFC',
          dark: '#3C0089',
        },
        // Secondary — Cyan
        secondary: {
          DEFAULT: '#06B6D4',
          light: '#53DDFC',
          dim: '#40CEED',
        },
        // Semantic
        success: {
          DEFAULT: '#10B981',
          light: '#34D399',
          dim: '#059669',
        },
        error: {
          DEFAULT: '#EF4444',
          light: '#FF6E84',
          dim: '#DC2626',
        },
        warning: {
          DEFAULT: '#F59E0B',
          light: '#FBBF24',
          dim: '#D97706',
        },
        gold: '#FFD700',
        // Text
        text: {
          primary: '#F5F5F7',
          secondary: '#ADAAAD',
          muted: 'rgba(255,255,255,0.4)',
        },
        // Glass
        glass: {
          border: 'rgba(255,255,255,0.06)',
          bg: 'rgba(22,22,26,0.7)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        'display': ['40px', { lineHeight: '1.1', fontWeight: '700', letterSpacing: '-0.02em' }],
        'h1': ['32px', { lineHeight: '1.2', fontWeight: '700', letterSpacing: '-0.02em' }],
        'h2': ['24px', { lineHeight: '1.3', fontWeight: '600' }],
        'h3': ['18px', { lineHeight: '1.4', fontWeight: '600' }],
        'body': ['14px', { lineHeight: '1.6', fontWeight: '400' }],
        'body-lg': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        'label': ['12px', { lineHeight: '1.4', fontWeight: '500' }],
        'label-xs': ['11px', { lineHeight: '1.4', fontWeight: '500', letterSpacing: '0.05em' }],
        'stat': ['24px', { lineHeight: '1.2', fontWeight: '700' }],
        'stat-lg': ['32px', { lineHeight: '1.1', fontWeight: '700' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '92': '23rem',
        '100': '25rem',
        '120': '30rem',
      },
      borderRadius: {
        'card': '12px',
        'btn': '8px',
        'pill': '9999px',
        'input': '8px',
      },
      boxShadow: {
        'glass': '0 8px 32px rgba(0, 0, 0, 0.4)',
        'glow-primary': '0 0 16px rgba(124, 58, 237, 0.2)',
        'glow-primary-lg': '0 0 24px rgba(124, 58, 237, 0.3)',
        'glow-success': '0 0 20px rgba(16, 185, 129, 0.15)',
        'glow-error': '0 0 16px rgba(239, 68, 68, 0.15)',
        'glow-gold': '0 0 24px rgba(255, 215, 0, 0.15)',
        'glow-secondary': '0 0 16px rgba(6, 182, 212, 0.15)',
        'card-hover': '0 16px 48px rgba(0, 0, 0, 0.5)',
        'ambient': '0 20px 40px rgba(0, 0, 0, 0.5)',
      },
      backdropBlur: {
        'glass': '24px',
        'light': '12px',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #7C3AED, #A855F7)',
        'gradient-primary-h': 'linear-gradient(90deg, #7C3AED, #A855F7)',
        'gradient-hero': 'linear-gradient(135deg, #7C3AED, #06B6D4)',
        'gradient-win': 'linear-gradient(135deg, #10B981, #06B6D4)',
        'gradient-loss': 'linear-gradient(135deg, #EF4444, #F59E0B)',
        'gradient-gold': 'linear-gradient(135deg, #FFD700, #F59E0B)',
        // Game card gradient placeholders
        'game-dice': 'linear-gradient(135deg, #7C3AED, #06B6D4)',
        'game-mines': 'linear-gradient(135deg, #F59E0B, #EF4444)',
        'game-plinko': 'linear-gradient(135deg, #06B6D4, #10B981)',
        'game-coinflip': 'linear-gradient(135deg, #FFD700, #F59E0B)',
        'game-limbo': 'linear-gradient(135deg, #A855F7, #EF4444)',
        'game-balloon': 'linear-gradient(135deg, #EF4444, #F59E0B)',
        'game-crash': 'linear-gradient(135deg, #EF4444, #7C3AED)',
        'game-rush': 'linear-gradient(135deg, #06B6D4, #7C3AED)',
        'game-wheel': 'linear-gradient(135deg, #FFD700, #A855F7)',
        'game-roulette': 'linear-gradient(135deg, #10B981, #FFD700)',
        'game-fastparity': 'linear-gradient(135deg, #A855F7, #06B6D4)',
        'game-keno': 'linear-gradient(135deg, #F59E0B, #10B981)',
        'game-hilo': 'linear-gradient(135deg, #06B6D4, #EF4444)',
        'game-blackjack': 'linear-gradient(135deg, #10B981, #1C1C22)',
        'game-tower': 'linear-gradient(135deg, #7C3AED, #FFD700)',
        'game-stairs': 'linear-gradient(135deg, #A855F7, #10B981)',
        'game-solocrash': 'linear-gradient(135deg, #EF4444, #06B6D4)',
        'game-rps': 'linear-gradient(135deg, #F59E0B, #7C3AED)',
        'game-ludo': 'linear-gradient(135deg, #FFD700, #06B6D4)',
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'card-lift': 'card-lift 0.2s ease forwards',
        'shimmer': 'shimmer 1.5s infinite',
        'fade-in': 'fade-in 0.3s ease forwards',
        'slide-up': 'slide-up 0.3s ease forwards',
        'scale-in': 'scale-in 0.2s ease forwards',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 16px rgba(124, 58, 237, 0.2)' },
          '50%': { boxShadow: '0 0 32px rgba(124, 58, 237, 0.4)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'slide-up': {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
      },
      transitionTimingFunction: {
        'bounce-out': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
    },
  },
  plugins: [],
}
