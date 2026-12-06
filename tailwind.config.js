/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Modern editorial palette - timeless, refined
        brand: {
          charcoal: '#1A1A2E',
          charcoalLight: '#2D2D44',
          ink: '#0F0F1A',
          paper: '#FEFEFE',
          paperWarm: '#FAFAF8',
          muted: '#6B6B7B',
          mutedLight: '#9A9AB0',
          mutedDark: '#3A3A4A',
          accent: '#C9A86C',      // Warm gold
          accentLight: '#E8D5A8',
          accentDark: '#A68A4C',
          border: '#E8E6E0',
          borderDark: '#3A3A4A',
        },
        // Semantic colors
        primary: {
          DEFAULT: '#1A1A2E',
          foreground: '#FEFEFE',
        },
        secondary: {
          DEFAULT: '#C9A86C',
          foreground: '#1A1A2E',
        },
        background: {
          DEFAULT: '#FAFAF8',
          card: '#FEFEFE',
          muted: '#F0EEE8',
        },
        foreground: {
          DEFAULT: '#1A1A2E',
          muted: '#6B6B7B',
        },
        border: {
          DEFAULT: '#E8E6E0',
        },
        ring: {
          DEFAULT: '#C9A86C',
        },
      },
      fontFamily: {
        sans: ['Inter Variable', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', 'serif'],
        display: ['Fraunces', 'Merriweather', 'serif'],
      },
      fontSize: {
        'display': ['clamp(3.5rem, 8vw, 6rem)', { lineHeight: '1.05', letterSpacing: '-0.03em', fontWeight: '700' }],
        'h1': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '600' }],
        'h2': ['clamp(1.875rem, 3.5vw, 3rem)', { lineHeight: '1.15', letterSpacing: '-0.01em', fontWeight: '600' }],
        'h3': ['clamp(1.5rem, 2.5vw, 2.25rem)', { lineHeight: '1.2', fontWeight: '600' }],
        'h4': ['clamp(1.25rem, 2vw, 1.5rem)', { lineHeight: '1.3', fontWeight: '500' }],
        'lead': ['clamp(1.125rem, 2vw, 1.25rem)', { lineHeight: '1.7', fontWeight: '400' }],
        'body': ['1rem', { lineHeight: '1.75' }],
        'sm': ['0.875rem', { lineHeight: '1.6' }],
        'xs': ['0.8125rem', { lineHeight: '1.5' }],
        'caption': ['0.75rem', { lineHeight: '1.5', fontWeight: '500', letterSpacing: '0.05em', textTransform: 'uppercase' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        'container': 'min(1200px, 100% - 3rem)',
        'container-wide': 'min(1400px, 100% - 4rem)',
      },
      borderRadius: {
        'card': '12px',
        'card-lg': '16px',
        'card-xl': '24px',
        'pill': '9999px',
      },
      boxShadow: {
        'soft': '0 2px 8px rgba(0, 0, 0, 0.04)',
        'card': '0 4px 16px rgba(0, 0, 0, 0.05)',
        'card-hover': '0 12px 32px rgba(0, 0, 0, 0.08)',
        'elevated': '0 20px 40px rgba(0, 0, 0, 0.1)',
        'inner': 'inset 0 1px 0 rgba(255,255,255,0.5)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(180deg, rgba(250,250,248,0) 0%, #FAFAF8 60%, #FAFAF8 100%)',
        'hero-gradient-dark': 'linear-gradient(180deg, rgba(15,15,26,0) 0%, #0F0F1A 60%, #0F0F1A 100%)',
      },
      transitionDuration: {
        'fast': '150ms',
        'normal': '250ms',
        'slow': '350ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0.2, 0.7, 0.2, 1)',
        'ease-spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      zIndex: {
        'header': '50',
        'dropdown': '100',
        'modal': '200',
        'toast': '300',
      },
      screens: {
        'xs': '480px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false,
  },
}