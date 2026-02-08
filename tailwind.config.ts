import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx,js,jsx}", "./pages/**/*.{ts,tsx,js,jsx}", "./components/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        "fixora-dark": "#120C0B",
        "fixora-cream": "#FBF9F4",
        "fixora-orange": "#D95D39",
        "fixora-green": "#2D9C65",
        "fixora-gray": "#E5E3DF",
        "fixora-brown": "#160F0D",
      },
      fontFamily: {
        serif: ["var(--font-display-serif)", "serif"],
        sans: ["var(--font-ui-sans)", "sans-serif"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 3s infinite",
        "spin-slow": "spin 12s linear infinite",
        shimmer: "shimmer 2s infinite",
        "fade-in": "fadeIn 0.8s ease-out forwards",
        blob: "blob 10s infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        shimmer: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        blob: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -50px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
          "100%": { transform: "translate(0px, 0px) scale(1)" },
        },
      },
    },
  },
};

export default config;
