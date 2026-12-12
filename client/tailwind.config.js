
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {

      width: {
        '128': '32rem',
        '144': '36rem',
        '152': '38rem',
        '160': '40rem'
      },
      height: {
        '66': '16.5rem'
      },
      screens: {
        xs: "375px",
      },
      backgroundColor: {
        "dark-colour": "#212121",
        "custom-purple": "#8263DC",
      },
      fontFamily: {
        brick: ['"NT Brick Sans"', "sans-serif"],
        archivo: ['var(--font-ui)'],
        body: ['var(--font-body)'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '100%' },
          '50%': { opacity: '0%' },
        }
      },
    },
  },
  plugins: [],
}
