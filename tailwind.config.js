/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/**/*.html"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Swedish Modern palette - primary
        swedish: {
          cream: '#FDFBF7',
          pink: '#B496C3',
          pinkLight: '#E8D5F0',
          pinkDark: '#8A6FA8',
          blue: '#8FA0B5',
          blueLight: '#D0D8E8',
          blueDark: '#6B7A96',
          sage: '#A8B8A0',
          sageLight: '#E8EDE6',
          sageDark: '#7A8A72',
          terracotta: '#D4A574',
          terracottaLight: '#F0E5DB',
          terracottaDark: '#B88A5A',
          charcoal: '#2D2D2D',
          charcoalLight: '#4A4A4A',
          charcoalDark: '#1A1A1A',
        },
        // NordPass-inspired colors
        nordpass: {
          blue: '#00B4D8',
          blueLight: '#48CAE4',
          blueDark: '#0096C7',
          charcoal: '#1A2432',
          charcoalLight: '#2D3748',
          charcoalDark: '#0F172A',
        },
        // Semantic aliases
        primary: {
          DEFAULT: '#B496C3',
          light: '#E8D5F0',
          dark: '#8A6FA8',
        },
        secondary: {
          DEFAULT: '#8FA0B5',
          light: '#D0D8E8',
          dark: '#6B7A96',
        },
        accent: {
          DEFAULT: '#D4A574',
          light: '#F0E5DB',
          dark: '#B88A5A',
        },
        background: {
          DEFAULT: '#FDFBF7',
          card: '#FFFFFF',
          muted: '#F5F3EF',
        },
        foreground: {
          DEFAULT: '#2D2D2D',
          muted: '#6B6B6B',
          subtle: '#9A9A9A',
        },
        border: {
          DEFAULT: '#E8E4DD',
          light: '#F0ECE4',
          dark: '#D8D2C8',
        },
        ring: {
          DEFAULT: 'rgba(180, 150, 195, 0.16)',
          focus: 'rgba(180, 150, 195, 0.24)',
        },
        // Dark mode overrides (applied via .dark class)
        dark: {
          background: {
            DEFAULT: '#1A1A1A',
            card: '#242424',
            muted: '#2A2A2A',
          },
          foreground: {
            DEFAULT: '#F5F3EF',
            muted: '#B8B4AD',
            subtle: '#8A8680',
          },
          border: {
            DEFAULT: '#3A3836',
            light: '#4A4744',
            dark: '#2A2826',
          },
          ring: {
            DEFAULT: 'rgba(180, 150, 195, 0.12)',
            focus: 'rgba(180, 150, 195, 0.20)',
          },
        },
        // Palette system for ArticleCard (5 palettes)
        editorial: {
          ink: '#1a2640',
          paper: '#fffaf6',
          accent: '#da426c',
        },
        vibrant: {
          pink: '#e63c74',
          blue: '#424cda',
          lilac: '#eee7ff',
          lime: '#e9f8ac',
        },
        tourism: {
          bg: '#0b1710',
          card: '#F7F2E8',
          accent: '#f0a84d',
        },
        article: {
          bg: '#1A2432',
          paper: '#FDFBF7',
          pink: '#B496C3',
        },
        weekend: {
          bg: '#1a1a2e',
          card: '#16213e',
          accent: '#e94560',
          gold: '#f5e6a0',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        serif: ['Merriweather', 'Georgia', '"Times New Roman"', 'serif'],
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
        editorial: ['Merriweather', 'Iowan Old Style', 'Baskerville', 'Palatino Linotype', 'Georgia', 'serif'],
      },
      fontSize: {
        'hero': ['clamp(43px, 6.6vw, 86px)', { lineHeight: '1.02', letterSpacing: '-0.067em', fontWeight: '900' }],
        'hero-sm': ['clamp(38px, 11vw, 57px)', { lineHeight: '1.05', letterSpacing: '-0.05em', fontWeight: '900' }],
        'heading-xl': ['clamp(42px, 7vw, 68px)', { lineHeight: '1.02', letterSpacing: '-0.035em', fontWeight: '700' }],
        'heading-lg': ['clamp(35px, 4vw, 52px)', { lineHeight: '1.04', letterSpacing: '-0.04em', fontWeight: '750' }],
        'heading-md': ['clamp(24px, 3vw, 34px)', { lineHeight: '1.14', letterSpacing: '-0.055em', fontWeight: '850' }],
        'heading-sm': ['clamp(20px, 2vw, 26px)', { lineHeight: '1.16', letterSpacing: '-0.035em', fontWeight: '800' }],
        'body-lg': ['18px', { lineHeight: '1.78', fontFamily: 'Georgia, serif' }],
        'body-md': ['17px', { lineHeight: '1.6', fontFamily: 'system-ui, sans-serif' }],
        'body-sm': ['15px', { lineHeight: '1.65', fontFamily: 'system-ui, sans-serif' }],
        'caption': ['12px', { lineHeight: '1.5', fontWeight: '500' }],
        'meta': ['11px', { lineHeight: '1.35', fontWeight: '850', letterSpacing: '0.04em' }],
        'kicker': ['11px', { lineHeight: '1.5', fontWeight: '900', letterSpacing: '0.16em', textTransform: 'uppercase' }],
      },
      spacing: {
        '18': '4.5rem', // 72px
        '22': '5.5rem', // 88px
        '26': '6.5rem', // 104px
        '30': '7.5rem', // 120px,
        'container': 'min(1220px, calc(100% - 48px))',
        'container-wide': 'min(1280px, calc(100% - 64px))',
        'container-narrow': 'min(1160px, calc(100% - 48px))',
      },
      borderRadius: {
        'card': '12px',
        'card-sm': '8px',
        'card-lg': '16px',
        'pill': '9999px',
        'editorial': '20px',
        'editorial-sm': '14px',
      },
      boxShadow: {
        'soft': '0 4px 12px rgba(0, 0, 0, 0.04)',
        'soft-lg': '0 8px 24px rgba(0, 0, 0, 0.06)',
        'card': '0 2px 8px rgba(0, 0, 0, 0.03)',
        'card-hover': '0 12px 28px rgba(0, 0, 0, 0.06)',
        'elevated': '0 20px 40px rgba(0, 0, 0, 0.08)',
        'inner-light': 'inset 0 1px 0 rgba(255,255,255,.035)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse at 92% 10%, rgba(180, 150, 195, 0.12) 0%, transparent 33%), radial-gradient(ellipse at 73% 80%, rgba(143, 160, 181, 0.10) 0%, transparent 35%), linear-gradient(120deg, #FDFBF7 0%, #F5F3EF 52%, #EDEAE3 100%)',
        'card-gradient': 'linear-gradient(115deg, #FFFFFF 60%, #FDFBF7)',
        'events-preview': 'linear-gradient(128deg, #F3EFFF, #FFF3F6 75%, #FFF8E6)',
        'article-premium': 'radial-gradient(circle at 88% 8%, rgba(180, 150, 195, 0.08) 0%, transparent 34%), linear-gradient(145deg, rgba(255,255,255,0.98), rgba(253, 251, 247, 0.92))',
        'editorial-page': 'linear-gradient(180deg, rgba(255,255,255,0.98), rgba(253, 251, 247, 0.88))',
      },
      animation: {
        'skeleton': 'skeleton-loading 1.5s infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
      },
      keyframes: {
        'skeleton-loading': {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'fadeIn': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slideUp': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slideDown': {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scaleIn': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      transitionDuration: {
        'fast': '150ms',
        'normal': '180ms',
        'slow': '220ms',
        '300': '300ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0.2, 0.7, 0.2, 1)',
        'ease-spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      zIndex: {
        'header': '50',
        'category-nav': '40',
        'banner': '30',
        'sidebar': '20',
        'modal-backdrop': '50',
        'modal': '51',
        'toast': '100',
        'language-tools': '80',
        'terminal': '1000',
      },
      screens: {
        'mobile': '360px',
        'mobile-lg': '390px',
        'tablet': '768px',
        'laptop': '1024px',
        'desktop': '1440px',
        'wide': '1600px',
      },
    },
  },
  plugins: [],
  corePlugins: {
    preflight: false,
  },
}