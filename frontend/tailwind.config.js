/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#4f46e5",
        "primary-dark": "#4338ca",
        "primary-light": "#e0e7ff",
        surface: "#ffffff",
        background: "#f8fafc",
        border: "#e2e8f0",
        text: "#1e293b",
        "text-muted": "#64748b",
        danger: "#ef4444",
        success: "#22c55e",
      },
    },
  },
  plugins: [],
};
