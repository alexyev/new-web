import type { Config } from "tailwindcss";

// Colours are RGB triplets so opacity modifiers (text-muted/60, bg-accent/10,
// border-accent/50 …) compile. With bare `var(--x)` strings Tailwind 3 drops
// every `/NN` class silently.
const c = (name: string) => `rgb(var(--${name}-rgb) / <alpha-value>)`;

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: c("background"),
        foreground: c("foreground"),
        accent: c("accent"), // rosewood — text, links, active states
        rose: c("rose"), // dusty rose — fills, rules, glows only
        muted: c("muted"),
        border: c("border"),
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-cormorant)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
