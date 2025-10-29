// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#373737",
        accent: "#1F2937",
        secondary: "#6B7280",
        light: "#9CA3AF",
      },
    },
  },
  plugins: [],
};

export default config;