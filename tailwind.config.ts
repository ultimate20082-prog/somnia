import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#05060f",
          soft: "#0a0b1e",
          card: "#0f1128",
        },
        fg: {
          DEFAULT: "#e8e9f3",
          muted: "#8a8fae",
        },
        accent: {
          DEFAULT: "#7c5cff",
          soft: "#4b3fd6",
          glow: "rgba(124, 92, 255, 0.35)",
        },
        border: {
          soft: "rgba(124, 92, 255, 0.15)",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "sans-serif"],
        display: ["var(--font-manrope)", "Arial", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        glow: "0 0 60px rgba(124, 92, 255, 0.25)",
        card: "0 20px 60px -20px rgba(0, 0, 0, 0.6)",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid-faint": "40px 40px",
      },
    },
  },
  plugins: [],
};

export default config;