import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        accent: { 300: "#fdba74", 400: "#fb923c", 500: "#f97316", 600: "#ea580c", 700: "#c2410c" },
        dark: "#0a0a0a", charcoal: "#141414", smoke: "#1e1e1e", chalk: "#f5f5f5",
      },
      fontFamily: { display: ["var(--font-display)", "sans-serif"], body: ["var(--font-body)", "sans-serif"] },
      animation: { "fire-glow": "fireGlow 3s ease-in-out infinite" },
      keyframes: { fireGlow: { "0%, 100%": { boxShadow: "0 0 40px #f973164d" }, "50%": { boxShadow: "0 0 80px #f9731699" } } },
    },
  },
  plugins: [],
};
export default config;