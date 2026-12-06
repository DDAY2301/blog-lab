/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/**/*.html"
  ],
  theme: {
    extend: {
      colors: {
        // Primary editorial palette (from styles.css, bloglab-vibrant-2026.css, editorial-theme.css)
        ink: {
          DEFAULT: '#1a2640',
          dark: '#243447',
          forest: '#173A2A',
          navy: '#24344A',
          warm: '#243247',
          cool: '#172b42',
          atelier: '#23332f',
          pigment: '#252f2b',
          art: '#2f342d',
        },
        paper: {
          DEFAULT: '#fffaf6',
          warm: '#f7f5ef',
          cool: '#f6f4ef',
          cream: '#F4F0E7',
          atelier: '#f6ebd7',
          light: '#fbf4e6',
          pigment: '#f6eddb',
          art: '#f3e9d5',
          cream: '#fbf3e4',
        },
        white: {
          DEFAULT: '#ffffff',
          warm: '#fffefd',
          cool: '#fbfdff',
          atelier: '#faf9f6',
        },
        line: {
          DEFAULT: '#e9e2e4',
          warm: '#dedfd9',
          cool: '#d9dfe4',
          editorial: '#D7D9D0',
          atelier: '#e9e2e4',
        },
        muted: {
          DEFAULT: '#596477',
          warm: '#66716a',
          cool: '#526579',
          editorial: '#667267',
          atelier: '#596477',
        },
        // Brand colors (primary accent)
        brand: {
          green: {
            DEFAULT: '#176b45',
            dark: '#0e4d31',
            forest: '#173A2A',
            darkForest: '#102A1E',
            editorial: '#da426c', // pink accent from vibrant theme
            editorialDark: '#b72350',
            warm: '#245541',
            darkWarm: '#1e4533',
            cool: '#b34d36',
            darkCool: '#913b2a',
            studio: '#3479d8',
            darkStudio: '#174d8c',
          },
          mint: {
            DEFAULT: '#ddefd8',
            editorial: '#CCD5B6',
            soft: '#dbeaf7',
          },
          orange: {
            DEFAULT: '#e96f3b',
            editorial: '#C7B184',
            warm: '#ef9c2a',
            afterdark: '#b78cff',
          },
          blue: {
            DEFAULT: '#424cda',
            dark: '#252db0',
            editorial: '#7fa9d1',
            darkEditorial: '#527fa8',
            studio: '#3479d8',
          },
          lilac: {
            DEFAULT: '#eee7ff',
          },
          tangerine: {
            DEFAULT: '#ffb66b',
          },
          sand: {
            DEFAULT: '#C7B184',
          },
          sage: {
            DEFAULT: '#A9B89A',
            soft: '#CCD5B6',
          },
        },
        // Semantic UI colors
        surface: {
          soft: 'rgba(255,255,255,.74)',
          strong: 'rgba(255,255,255,.94)',
          card: 'rgba(250, 249, 246, .96)',
          dark: 'rgba(255,255,255,.045)',
          darkStrong: 'rgba(255,255,255,.018)',
        },
        ring: {
          DEFAULT: 'rgba(23,107,69,.14)',
          accent: 'rgba(214,60,116,.12)',
          blue: 'rgba(66,76,218,.12)',
        },
        shadow: {
          DEFAULT: '0 16px 48px rgba(23, 33, 27, .09)',
          editorial: '0 18px 52px rgba(36, 50, 71, .10)',
          card: '0 6px 26px rgba(44, 34, 65, .045)',
          cardHover: '0 18px 34px rgba(34, 35, 70, .10)',
          strong: '0 28px 82px rgba(3, 18, 12, .22)',
        },
        // Category-specific colors (from article templates)
        category: {
          newsroom: {
            accent: '#35536f',
            soft: '#e9eff4',
            strong: '#1b3145',
          },
          pulse: {
            accent: '#e45c38',
            soft: '#fff0e8',
            strong: '#9e331b',
          },
          afterdark: {
            accent: '#b78cff',
            soft: '#262032',
            strong: '#efe5ff',
          },
          studio: {
            accent: '#3479d8',
            soft: '#e8f2ff',
            strong: '#174d8c',
          },
          fieldnote: {
            accent: '#8a7449',
            soft: '#f4eddf',
            strong: '#5a4727',
          },
          magazine: {
            accent: '#c45f83',
            soft: '#faeaf0',
            strong: '#813853',
          },
        },
        // Tourism dark theme
        tourism: {
          bg: '#0b1710',
          bgDeep: '#102119',
          card: '#F7F2E8',
          cardBorder: 'rgba(224,216,197,.66)',
          text: '#EFF0E7',
          textMuted: 'rgba(229,235,220,.64)',
          accent: '#f0a84d',
          accentHover: '#f6bb70',
          brandMark: '#f0b15f',
          brandMarkText: '#153323',
          headerBg: 'rgba(10,28,18,.72)',
          headerBorder: 'rgba(255,255,255,.12)',
        },
        // Calendar/Event colors
        event: {
          concert: '#8b5cf6',
          exhibition: '#3b82f6',
          festival: '#ec4899',
          club: '#6366f1',
          other: '#6b7280',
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
        'card': '20px',
        'card-sm': '16px',
        'card-lg': '24px',
        'pill': '9999px',
        'editorial': '30px',
        'editorial-sm': '22px',
      },
      boxShadow: {
        'editorial': '0 18px 52px rgba(36, 50, 71, .10)',
        'card': '0 6px 26px rgba(44, 34, 65, .045)',
        'card-hover': '0 18px 34px rgba(34, 35, 70, .10)',
        'strong': '0 28px 82px rgba(3, 18, 12, .22)',
        'inner-light': 'inset 0 1px 0 rgba(255,255,255,.035)',
        'tourism': '0 14px 34px rgba(4, 20, 13, .11), inset 0 1px 0 rgba(255,255,255,.70)',
        'tourism-hover': '0 20px 46px rgba(3, 18, 12, .16)',
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse at 92% 10%,#ffd1e1 0%,transparent 33%), radial-gradient(ellipse at 73% 80%,#e0dcff 0%,transparent 35%), linear-gradient(120deg,#fff8eb 0%,#fff5f9 52%,#fff7ec 100%)',
        'hero-tourism': 'linear-gradient(90deg,rgba(7,24,14,.88) 0%,rgba(7,24,14,.63) 52%,rgba(7,24,14,.25) 100%)',
        'card-gradient': 'linear-gradient(115deg,#fff 60%,#fff5ed)',
        'card-text': 'linear-gradient(130deg,#fff,#f8f2ff)',
        'events-preview': 'linear-gradient(128deg,#f3efff,#fff3f6 75%,#fff8e6)',
        'tourism-shell': 'radial-gradient(circle at 72% 8%, rgba(169, 184, 154, .10), transparent 34%), linear-gradient(145deg, rgba(32, 68, 52, .94), rgba(21, 53, 40, .96))',
        'article-premium': 'radial-gradient(circle at 88% 8%, color-mix(in srgb, var(--mint) 78%, transparent), transparent 34%), linear-gradient(145deg, color-mix(in srgb, var(--white) 98%, transparent), color-mix(in srgb, var(--paper) 86%, var(--white)))',
        'editorial-page': 'linear-gradient(180deg, color-mix(in srgb, var(--white) 98%, transparent), color-mix(in srgb, var(--paper) 18%, var(--white)))',
      },
      animation: {
        'skeleton': 'skeleton-loading 1.5s infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'travel-scene': 'travelScene 30s infinite ease-in-out',
      },
      keyframes: {
        'skeleton-loading': {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'travelScene': {
          '0%, 28%': { opacity: '0', transform: 'scale(1.04) translate3d(0,0,0)' },
          '5%, 23%': { opacity: '1' },
          '33%, 100%': { opacity: '0', transform: 'scale(1.12) translate3d(-1.2%,.8%,0)' },
        },
      },
      transitionDuration: {
        'fast': '150ms',
        'normal': '180ms',
        'slow': '220ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0.2, 0.7, 0.2, 1)',
      },
      zIndex: {
        'header': '25',
        'category-nav': '15',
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
    preflight: false, // We have our own CSS reset in styles.css
  },
}