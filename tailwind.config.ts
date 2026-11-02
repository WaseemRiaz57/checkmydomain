import type { Config } from "tailwindcss";

const c = (name: string) => `oklch(var(--c-${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    // Hallmark tokens only: the default palette is not available.
    colors: {
      transparent: "transparent",
      current: "currentColor",
      paper: { DEFAULT: c("paper"), 2: c("paper-2"), 3: c("paper-3") },
      rule: c("rule"),
      ink: { DEFAULT: c("ink"), 2: c("ink-2") },
      muted: c("muted"),
      lime: { DEFAULT: c("accent"), ink: c("accent-ink") },
      error: c("error"),
      warn: c("warn"),
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-rethink)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-rethink)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-azeret)", "ui-monospace", "monospace"],
      },
      borderRadius: { card: "var(--radius-card)" },
    },
  },
  plugins: [],
};

export default config;
