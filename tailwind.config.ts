import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FAFAF8", // page
        shell: "#EFF1EC", // quiet panels
        ink: "#16201B",
        stone: "#5E6862",
        line: "#DCE0D9",
        leaf: "#0F4A36", // hair-oil carton green: buttons, the dark band
        "leaf-deep": "#0A3526",
        berry: "#F07A13", // seabuckthorn: only where there is juice
        foil: "#E2BE7A", // gold, for the logo on green
        alert: "#A63A1B",
      },
      fontFamily: {
        sans: ["var(--font-figtree)", "system-ui", "sans-serif"],
        display: ["var(--font-marcellus)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
