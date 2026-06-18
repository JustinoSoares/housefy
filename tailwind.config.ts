import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "var(--primary)",
        primary100: "var(--primary-100)",
        primary200: "var(--primary-200)",
        primary300: "var(--primary-300)",

        background: "var(--background)",
        background100: "var(--background-100)",
        background200: "var(--background-200)",
        background300: "var(--background-300)",

        secondary: "var(--secondary)",
        secondary100: "var(--secondary-100)",
        secondary200: "var(--secondary-200)",
        secondary300: "var(--secondary-300)",

        text: "var(--foreground)",        
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
      },
    },
  },
  plugins: [],
} satisfies Config;