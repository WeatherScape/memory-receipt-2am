import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 0 42px rgba(248, 250, 252, 0.22)",
        receipt: "0 28px 80px rgba(0, 0, 0, 0.55)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseDoor: {
          "0%, 100%": { opacity: "0.68", transform: "scaleX(0.98)" },
          "50%": { opacity: "1", transform: "scaleX(1)" },
        },
        receiptPrint: {
          "0%": { height: "18px" },
          "100%": { height: "248px" },
        },
        scanLine: {
          "0%": { transform: "translateY(-120%)" },
          "100%": { transform: "translateY(260%)" },
        },
        warmGlow: {
          "0%, 100%": { boxShadow: "0 0 16px rgba(254, 243, 199, 0.18)" },
          "50%": { boxShadow: "0 0 34px rgba(254, 243, 199, 0.42)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 520ms ease-out both",
        pulseDoor: "pulseDoor 3s ease-in-out infinite",
        receiptPrint: "receiptPrint 2.4s ease-out both",
        scanLine: "scanLine 900ms ease-in-out both",
        warmGlow: "warmGlow 1.1s ease-in-out both",
      },
    },
  },
  plugins: [],
};

export default config;
