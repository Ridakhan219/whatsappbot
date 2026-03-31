/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#0B0F14',
          900: '#0B0F14',
        },
        accent: {
          400: '#00F5FF',
          500: '#00D4F0',
        },
        gradient: {
          'hero': 'linear-gradient(135deg, #0B0F14 0%, #1a2332 50%, #00F5FF 100%)',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
};

