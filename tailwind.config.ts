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
        "bg-primary": "#0d1117",
        "bg-surface": "#161b22",
        "bg-hover": "#1c2128",
        border: "#21262d",
        "border-strong": "#30363d",
        "text-primary": "#e6edf3",
        "text-muted": "#8b949e",
        "text-dim": "#484f58",
        "accent-blue": "#58a6ff",
        "accent-green": "#3fb950",
        "accent-red": "#f78166",
        "accent-yellow": "#e3b341",
        "accent-purple": "#bc8cff",
        "status-bar": "#1f6feb",
      },
      fontFamily: {
        mono: [
          "JetBrains Mono",
          "IBM Plex Mono",
          "Fira Code",
          "ui-monospace",
          "monospace",
        ],
      },
      fontSize: {
        xs: ["11px", { lineHeight: "1.6" }],
        sm: ["13px", { lineHeight: "1.6" }],
        base: ["13px", { lineHeight: "1.6" }],
        md: ["15px", { lineHeight: "1.6" }],
      },
    },
  },
  plugins: [],
};

export default config;
