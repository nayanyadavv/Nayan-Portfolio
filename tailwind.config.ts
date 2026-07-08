import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#050506",
        surface: "#0B0B0F",
        elevated: "#121218",
        line: "rgba(255,255,255,0.08)",
        muted: "#A1A1AA",
        accent: {
          red: "#FF453A",
          yellow: "#FFD60A",
          blue: "#0A84FF",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      animation: {
        "orb-1": "orb-1 26s ease-in-out infinite alternate",
        "orb-2": "orb-2 32s ease-in-out infinite alternate",
        "orb-3": "orb-3 38s ease-in-out infinite alternate",
        "pulse-dot": "pulse-dot 2.4s ease-in-out infinite",
      },
      keyframes: {
        "orb-1": {
          "0%": { transform: "translate3d(0,0,0) scale(1)" },
          "100%": { transform: "translate3d(12vw,10vh,0) scale(1.15)" },
        },
        "orb-2": {
          "0%": { transform: "translate3d(0,0,0) scale(1.1)" },
          "100%": { transform: "translate3d(-10vw,-8vh,0) scale(0.95)" },
        },
        "orb-3": {
          "0%": { transform: "translate3d(0,0,0) scale(0.95)" },
          "100%": { transform: "translate3d(8vw,-12vh,0) scale(1.1)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.45", transform: "scale(0.8)" },
        },
      },
      boxShadow: {
        glow: "0 0 80px -20px rgba(10,132,255,0.35)",
        card: "0 1px 0 0 rgba(255,255,255,0.06) inset, 0 20px 60px -30px rgba(0,0,0,0.9)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(120deg, #FF453A 0%, #FFD60A 50%, #0A84FF 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
