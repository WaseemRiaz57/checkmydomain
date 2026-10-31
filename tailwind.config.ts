import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        lime: {
          DEFAULT: "#CCFF00",
          50: "#F5FFB3",
          100: "#EEFF80",
          200: "#DDFF33",
          300: "#CCFF00",
          400: "#A3CC00",
          500: "#7A9900",
          600: "#526600",
          700: "#293300",
        },
        dark: {
          DEFAULT: "#0A0A0F",
          bg: "#0A0A0F",
          card: "#12121A",
          border: "#1E1E2E",
          surface: "#16161F",
          muted: "#8888A0",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "mesh-gradient":
          "radial-gradient(at 20% 20%, rgba(204, 255, 0, 0.08) 0%, transparent 50%), " +
          "radial-gradient(at 80% 50%, rgba(204, 255, 0, 0.05) 0%, transparent 50%), " +
          "radial-gradient(at 50% 80%, rgba(10, 10, 15, 0.9) 0%, transparent 100%)",
      },
      boxShadow: {
        glow: "0 0 20px rgba(204, 255, 0, 0.15), 0 0 60px rgba(204, 255, 0, 0.05)",
        "glow-lg":
          "0 0 30px rgba(204, 255, 0, 0.25), 0 0 80px rgba(204, 255, 0, 0.1)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
