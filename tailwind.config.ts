import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        darkBg: "#030712", // deep rich charcoal/black
        darkSurface: "#0b0f19", // deep navy/charcoal card surface
        lightBg: "#f8fafc",
        lightSurface: "#ffffff",
        accentTeal: "#14b8a6",
        accentBlue: "#0ea5e9",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
