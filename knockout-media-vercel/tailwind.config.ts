import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#080808', panel: '#141414', bone: '#F4F2ED', muted: '#A6A6A6', knockout: '#E7B82F', pale: '#F3D875'
      },
      boxShadow: { glow: '0 0 0 1px rgba(231,184,47,.2), 0 24px 80px rgba(0,0,0,.4)' },
      animation: { marquee: 'marquee 34s linear infinite', 'marquee-reverse': 'marqueeReverse 40s linear infinite' },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        marqueeReverse: { from: { transform: 'translateX(-50%)' }, to: { transform: 'translateX(0)' } }
      }
    }
  },
  plugins: []
};
export default config;
