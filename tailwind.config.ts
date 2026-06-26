import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#E8E0D4",
        primary: "#F92E12",
        text: "#1C1C1C",
        muted: "#6B6B6B"
      },
      fontFamily: {
        sans: ["var(--font-space-grotesk)", "Space Grotesk", "sans-serif"]
      },
      maxWidth: {
        site: "1280px"
      }
    }
  },
  plugins: []
};

export default config;
