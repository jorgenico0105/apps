import { transform } from 'framer-motion';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "header": "url('/img-1.jpg')"
      },
      boxShadow:{
        'custom': '2px 2px 10px 0px rgba(0, 0, 0, 0.75)'
      },
      maskImage: {
        'gradient': 'linear-gradient(to bottom, black 80%, transparent)',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "border-spin":{
          '100%':{
            transform:'rotate(-360deg)'
          }
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out", 
        "border-spin":"border-spin 7s linear infinite"
      },
      colors:{
        "claro":"#d5f8f8",
        "medio":"#a8e1e1",
        "oscuro":'#95d2d2',
      },
      backdropBlur: {
        md: '10px',
      },
    },
  },
  plugins: [],
}

