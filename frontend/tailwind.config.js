import tailwindcssAnimate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        paper: "#FAFAFA",
        acid: "#FFE600",
        pop: "#FF2D6E",
        electric: "#1E40FF",
        subtle: "#6B7280",
        border: "#111111",
        input: "#111111",
        ring: "#1E40FF",
        background: "#FAFAFA",
        foreground: "#111111",
        primary: {
          DEFAULT: "#111111",
          foreground: "#FAFAFA",
        },
        secondary: {
          DEFAULT: "#FFE600",
          foreground: "#111111",
        },
        destructive: {
          DEFAULT: "#FF2D6E",
          foreground: "#FAFAFA",
        },
        accent: {
          DEFAULT: "#1E40FF",
          foreground: "#FAFAFA",
        },
        muted: {
          DEFAULT: "#F3F4F6",
          foreground: "#6B7280",
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        body: [
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          '"SF Mono"',
          "Consolas",
          "monospace",
        ],
      },
      boxShadow: {
        brutal: "4px 4px 0 0 #111111",
        "brutal-hover": "6px 6px 0 0 #111111",
        "brutal-sm": "2px 2px 0 0 #111111",
        "brutal-lg": "8px 8px 0 0 #111111",
        "brutal-none": "0 0 0 0 #111111",
      },
      borderRadius: {
        none: "0",
        sm: "2px",
        md: "4px",
        lg: "8px",
      },
      keyframes: {
        float: {
          "0%,100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-12px) rotate(3deg)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin-slow 20s linear infinite",
      },
    },
  },
  plugins: [tailwindcssAnimate],
};
