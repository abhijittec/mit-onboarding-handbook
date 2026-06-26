import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './data/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          maroon: '#6B0F1A',
          'maroon-dark': '#4A0812',
          orange: '#E87722',
          'orange-light': '#F5A623',
          gold: '#D4A853',
          cream: '#FAF7F2',
          paper: '#FFFEF9',
          ink: '#1C1917',
          slate: '#64748B',
          mist: '#E2E8F0',
        },
        /* Heyzine / FlipHTML5 inspired reader chrome */
        reader: {
          desk: '#4A4A4A',
          'desk-dark': '#363636',
          toolbar: '#FFFFFF',
          'toolbar-hover': '#F1F5F9',
          accent: '#0EA5E9',
          'accent-hover': '#0284C7',
        },
        flip: {
          blue: '#0066CC',
          'blue-light': '#E8F4FD',
          navy: '#1E293B',
        },
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        book: '0 4px 24px rgba(0,0,0,0.35), 0 12px 48px rgba(0,0,0,0.25)',
        'book-open':
          '0 0 0 1px rgba(255,255,255,0.08), 0 20px 60px rgba(0,0,0,0.45), inset -3px 0 8px rgba(0,0,0,0.15)',
        toolbar: '0 4px 24px rgba(0,0,0,0.18), 0 0 0 1px rgba(0,0,0,0.06)',
        'card-hover': '0 12px 40px rgba(0,102,204,0.12)',
      },
      backgroundImage: {
        'desk-texture':
          'linear-gradient(180deg, #525252 0%, #404040 40%, #383838 100%)',
        'hero-clean': 'linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 50%, #FFF7ED 100%)',
      },
    },
  },
  plugins: [],
};

export default config;
