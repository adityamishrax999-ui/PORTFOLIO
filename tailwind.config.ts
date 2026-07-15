import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "Space Grotesk", "system-ui", "sans-serif"]
      },
      colors: {
        void: "#05060b",
        ink: "#f8fbff",
        cyan: "#48f4ff",
        violet: "#9c7dff",
        plasma: "#ff4fd8"
      },
      boxShadow: {
        neon: "0 0 36px rgba(72, 244, 255, 0.34)",
        violet: "0 0 42px rgba(156, 125, 255, 0.32)"
      }
    }
  },
  plugins: []
};

export default config;
