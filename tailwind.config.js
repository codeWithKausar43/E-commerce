/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Dark green glass theme
        g: {
          950: '#050f05',
          900: '#0a1a0a',
          800: '#0e1f0e',
          700: '#152315',
          600: '#1a2e1a',
          500: '#1f3520',
          400: '#2a4a2a',
          300: '#3a7a3a',
          200: '#4e9b4e',
          100: '#6ebe6e',
          50:  '#a8dda8',
        },
        accent: {
          DEFAULT: '#3d8c3d',
          light:   '#4e9b4e',
          dark:    '#2e6b2e',
          glow:    '#6ebe6e',
        },
        glass: {
          white:  'rgba(255,255,255,0.05)',
          border: 'rgba(255,255,255,0.08)',
          hover:  'rgba(255,255,255,0.10)',
        },
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
        'hero-gradient':  'linear-gradient(135deg, #050f05 0%, #0e2010 40%, #152315 100%)',
        'card-gradient':  'linear-gradient(135deg, rgba(42,74,42,0.4) 0%, rgba(26,46,26,0.6) 100%)',
        'btn-gradient':   'linear-gradient(135deg, #3d8c3d 0%, #2e6b2e 100%)',
        'admin-gradient': 'linear-gradient(180deg, #050f05 0%, #0a1a0a 100%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        glass: '16px',
        'glass-lg': '24px',
        'glass-xl': '32px',
      },
      boxShadow: {
        glass:       '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.08)',
        'glass-sm':  '0 4px 16px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06)',
        'glass-lg':  '0 16px 48px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.10)',
        'glass-glow':'0 8px 32px rgba(62,140,62,0.3), inset 0 1px 0 rgba(255,255,255,0.08)',
        'accent':    '0 4px 24px rgba(62,140,62,0.4)',
        'accent-lg': '0 8px 40px rgba(62,140,62,0.5)',
      },
      backdropBlur: {
        glass: '20px',
        xs:    '4px',
      },
      animation: {
        'fade-in':    'fadeIn 0.3s ease-in-out',
        'slide-up':   'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'float':      'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn:    { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp:   { from: { opacity: '0', transform: 'translateY(20px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        slideDown: { from: { opacity: '0', transform: 'translateY(-10px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        pulseGlow: { '0%,100%': { boxShadow: '0 0 20px rgba(62,140,62,0.3)' }, '50%': { boxShadow: '0 0 40px rgba(62,140,62,0.6)' } },
        float:     { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
      },
    },
  },
  plugins: [],
};
