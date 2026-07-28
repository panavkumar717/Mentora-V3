/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "#FFFDF7",
          50: "#FFFFFF",
          100: "#FFFDF7",
          200: "#FAF6EE",
          300: "#F5EFE0",
        },
        navy: {
          950: "#080D1A",
          900: "#0F172A",
          800: "#1E293B",
          700: "#334155",
          600: "#475569",
          500: "#64748B",
        },
        amber: {
          soft: "#FEF3C7",
          warm: "#FBBF24",
          brand: "#F59E0B",
          dark: "#D97706",
        },
        orange: {
          warm: "#F97316",
          deep: "#EA580C",
        },
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        'warm-sm': '0 4px 20px -2px rgba(245, 158, 11, 0.06)',
        'warm-md': '0 12px 30px -4px rgba(15, 23, 42, 0.05), 0 4px 12px -2px rgba(245, 158, 11, 0.04)',
        'warm-lg': '0 20px 40px -6px rgba(15, 23, 42, 0.07), 0 8px 24px -4px rgba(245, 158, 11, 0.06)',
        'warm-glow': '0 0 35px 0 rgba(251, 191, 36, 0.2)',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.9', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.02)' },
        },
      },
    },
  },
  plugins: [],
};
