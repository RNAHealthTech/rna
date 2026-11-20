/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        purple: 'hsl(var(--purple))',
        'purple-dark': '#5534b8',
        lightpurple: 'hsl(var(--lightpurple))',
        verylight: 'hsl(var(--verylight))', 
        lavender: 'hsl(var(--lavender))',
        grey: 'hsl(var(--grey))',
        white: 'hsl(var(--white))',
        black: 'hsl(var(--black))',
        'peacher': '#FAF9FE',
        'platinum': '#E5E7EB',
        'oxford-blue': '#1F2937',
        'background': '#160F0E'
      },
      fontFamily: {
        'pt-serif': ['PT Serif', 'serif'],
        'work-sans-slab': ['Work Sans', 'sans-serif'],
        'work-sans': ['Work Sans', 'sans-serif'], 
        'fraunces-slab': ['Fraunces', 'serif'],
        'fraunces': ['Fraunces', 'serif']
      },
      fontWeight: {
        light: 300,
        regular: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        marquee2: 'marquee2 30s linear infinite', 
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marquee2: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      }
    },
  },
  plugins: [],
}
