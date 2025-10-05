/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 3.9%)',
        text: 'hsl(0, 0%, 98%)',
        'text-muted': 'hsl(240, 5%, 64%)',
        primary: 'hsl(262, 83%, 58%)',
        'primary-hover': 'hsl(262, 83%, 48%)',
        accent: 'hsl(173, 80%, 40%)',
        'accent-hover': 'hsl(173, 80%, 30%)',
        surface: 'hsl(240, 6%, 10%)',
        'surface-hover': 'hsl(240, 6%, 14%)',
        border: 'hsl(240, 4%, 16%)',
        success: 'hsl(142, 76%, 36%)',
        warning: 'hsl(38, 92%, 50%)',
        error: 'hsl(0, 72%, 51%)',
        chart1: 'hsl(262, 83%, 58%)',
        chart2: 'hsl(173, 80%, 40%)',
        chart3: 'hsl(38, 92%, 50%)',
        chart4: 'hsl(280, 70%, 60%)',
        chart5: 'hsl(200, 80%, 50%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(240, 10%, 0%, 0.4)',
        'card-hover': '0 12px 32px hsla(240, 10%, 0%, 0.5)',
        'glow': '0 0 20px hsla(262, 83%, 58%, 0.3)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'fade-in': 'fade-in 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        'slide-up': 'slide-up 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { 
            transform: 'scale(1)',
            boxShadow: '0 0 20px hsla(262, 83%, 58%, 0.3)'
          },
          '50%': { 
            transform: 'scale(1.02)',
            boxShadow: '0 0 30px hsla(262, 83%, 58%, 0.5)'
          },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-up': {
          '0%': { 
            opacity: '0',
            transform: 'translateY(12px)'
          },
          '100%': { 
            opacity: '1',
            transform: 'translateY(0)'
          },
        },
      },
    },
  },
  plugins: [],
}