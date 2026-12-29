import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/archive/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#061A17',
        'deep-teal': '#0C2E2A',
        'teal-night': '#123B34',
        'teal-shadow': '#144D43',
        'teal-deep': '#1E6C5D',
        'brand-teal': '#2E8C77',
        mint: '#7BD5C2',
        'mint-light': '#9FE7D6',
        'mint-pale': '#BDF0E3',
        'near-white': '#D8F8ED',
        paper: '#F5F7F5',
        mist: '#E6ECE9',
        'ink-muted': '#47615A',
        'rule-light': '#C6D4CE',
      },
      fontFamily: {
        sans: ['var(--font-manrope)', 'var(--font-ibm-arabic)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-newsreader)', 'var(--font-ibm-arabic)', 'Georgia', 'serif'],
        mono: ['var(--font-plex-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
