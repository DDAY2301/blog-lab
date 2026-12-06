/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/**/*.html"
  ],
  theme: {
    extend: {
      colors: {
        'brand-paper': '#FEFEFE',
        'brand-paperWarm': '#FAFAF8',
        'brand-charcoal': '#1A1A2E',
        'brand-charcoalLight': '#2D2D44',
        'brand-ink': '#0F0F1A',
        'brand-muted': '#6B6B7B',
        'brand-mutedLight': '#9A9AB0',
        'brand-mutedDark': '#3A3A4A',
        'brand-accent': '#C9A86C',
        'brand-accentLight': '#E8D5A8',
        'brand-accentDark': '#A68A4C',
        'brand-border': '#E8E6E0',
        'brand-borderDark': '#3A3A4A',
      },
      fontFamily: {
        'sans': ['Inter Variable', 'Inter', 'system-ui', 'sans-serif'],
        'serif': ['Merriweather', 'Georgia', 'serif'],
        'display': ['Fraunces', 'Merriweather', 'serif'],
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
      screens: {
        'xs': '480px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px'
      },
      transitionDuration: {
        'fast': '150ms',
        'normal': '250ms',
        'slow': '350ms',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0.2, 0.7, 0.2, 1)',
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      maxWidth: {
        'container': 'min(1200px, 100% - 3rem)',
        'container-wide': 'min(1400px, 100% - 4rem)',
      }
    }
  },
  plugins: []
}