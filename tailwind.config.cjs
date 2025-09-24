/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-root': 'var(--bg-root)',
        'bg-elev': 'var(--bg-elev)',
        'stroke': 'var(--stroke)',
        'text': 'var(--text)',
        'text-dim': 'var(--text-dim)',
        'brand': 'var(--brand)',
        'brand-2': 'var(--brand-2)',
        'success': 'var(--success)',
        'warning': 'var(--warning)',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        'tight': '-0.025em',
      },
    },
  },
  plugins: [],
}
