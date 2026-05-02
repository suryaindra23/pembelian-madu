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
        honey: {
          50: "#FFF9E8",
          100: "#FFF1C5",
          300: "#F6C450",
          500: "#E8A21A",
          700: "#9B5E10",
          900: "#4A2A08",
        },
      },
    },
  },
  plugins: [],
};
export default config;
