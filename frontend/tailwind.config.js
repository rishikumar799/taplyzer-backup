/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sky-blue': '#2BBEF3',
        'midnight-blue': '#0A2540',
        'soft-silver': '#E5E8EB',
        'neon-accent': '#00FFFF',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
        'space': ['Space Grotesk', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-sky': 'linear-gradient(135deg, #ffffff 0%, #E0F7FF 50%, #2BBEF3 100%)',
        'gradient-midnight': 'linear-gradient(135deg, #0A2540 0%, #1a3a5c 100%)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #2BBEF3, 0 0 10px #2BBEF3' },
          '100%': { boxShadow: '0 0 10px #2BBEF3, 0 0 20px #2BBEF3, 0 0 30px #2BBEF3' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
