import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Bio-Digital Neon Aesthetic
        'deep-space': {
          DEFAULT: '#0A0A2A',
          light: '#1a0b2e',
          dark: '#050515',
        },
        'life-cyan': {
          DEFAULT: '#00FFFF',
          glow: '#00FFFF99',
          dark: '#00CCCC',
        },
        'phoenix-orange': {
          DEFAULT: '#FF4500',
          glow: '#FF450099',
          dark: '#CC3700',
        },
        'organic-lime': {
          DEFAULT: '#32CD32',
          glow: '#32CD3299',
          dark: '#28A428',
        },
        'premium-gold': {
          DEFAULT: '#FFD700',
          glow: '#FFD70099',
          dark: '#CCB800',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-living': 'linear-gradient(135deg, #0A0A2A 0%, #1a0b2e 100%)',
        'gradient-phoenix': 'linear-gradient(135deg, #FF4500 0%, #FFD700 100%)',
        'gradient-health': 'linear-gradient(135deg, #32CD32 0%, #00FFFF 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'blob': 'blob 7s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'neon-cyan': '0 0 20px rgba(0, 255, 255, 0.5)',
        'neon-orange': '0 0 20px rgba(255, 69, 0, 0.5)',
        'neon-lime': '0 0 20px rgba(50, 205, 50, 0.5)',
        'neon-gold': '0 0 20px rgba(255, 215, 0, 0.5)',
      },
    },
  },
  plugins: [],
};

export default config;
