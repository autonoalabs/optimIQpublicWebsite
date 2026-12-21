import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'deep-teal': '#0C2E2A',
        'teal-night': '#123B34',
        'teal-shadow': '#144D43',
        'teal-deep': '#1E6C5D',
        'brand-teal': '#2E8C77',
        'mint': '#7BD5C2',
        'mint-light': '#9FE7D6',
        'mint-pale': '#BDF0E3',
        'near-white': '#D8F8ED',
        'paper': '#F4FBF9',
        'mist': '#DFEFEA',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'var(--font-ibm-arabic)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-jakarta)', 'var(--font-inter)', 'var(--font-ibm-arabic)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
