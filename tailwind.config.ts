import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./data/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#F7F8F6",
        surface: "#FFFFFF",
        ink: "#172027",
        muted: "#64717A",
        line: "#DCE2E3",
        brand: "#17465D",
        brandDark: "#103548",
        pale: "#EAF0F2"
      },
      fontFamily: {
        sans: ["Arial", "Helvetica Neue", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "monospace"]
      },
      boxShadow: {
        none: "none"
      }
    }
  },
  plugins: []
};

export default config;