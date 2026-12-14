import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#120d0b",
        panel: "#1e1714",
        inset: "#140d0a",
        brd: "rgba(255,255,255,0.08)",
        fg: "#f4efe9",
        muted: "#a89c93",
        faint: "#6f645d",
        orange: "#f2531b",
        orange2: "#ff7a3c",
        amber: "#f0a23c",
        green: "#49c27e",
        red: "#ff5a4d",
        blue: "#5b8cff",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
