import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      maxWidth: {
        '10xl': '200rem', // 3200px - gần gấp đôi kích thước trước
      },
      colors: {
        myrun: {
          neon: '#9EFF00',
          orange: '#FFC86F',
          'red-hot': '#E13A00',
          'deep-red': '#240000',
          'electric-blue': '#00C4FF',
          charcoal: '#1B1B1B',
          black: '#0C0C0C',
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 3s ease-in-out infinite',
        'blur-in': 'blur-in 0.6s ease-out forwards',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(158, 255, 0, 0.5)' },
          '100%': { boxShadow: '0 0 40px rgba(158, 255, 0, 0.8), 0 0 60px rgba(158, 255, 0, 0.5)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'blur-in': {
          '0%': { filter: 'blur(20px)', opacity: '0' },
          '100%': { filter: 'blur(0px)', opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-myrun': 'linear-gradient(135deg, #E13A00 0%, #FFC86F 100%)',
        'gradient-hero': 'linear-gradient(180deg, #E13A00 0%, #8B0000 50%, #000000 100%)',
        'gradient-radial': 'radial-gradient(circle, rgba(158, 255, 0, 0.1) 0%, transparent 70%)',
      }
    },
  },
  plugins: [],
};

export default config; 