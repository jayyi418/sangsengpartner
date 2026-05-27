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
        cream: "#FAF6F0",
        terracotta: "#C4611F",
        "tc-dark": "#A34E18",
        charcoal: "#1A1612",
        "tx-primary": "#1A1612",
        "tx-secondary": "#6B5E52",
        "tx-muted": "#A89688",
        "warm-border": "#E8DDD4",
      },
      fontFamily: {
        myeongjo: ["Nanum Myeongjo", "Georgia", "serif"],
        sans: ["Pretendard", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
