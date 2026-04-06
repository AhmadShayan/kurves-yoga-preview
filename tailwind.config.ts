import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Kurves Yoga palette — calm sage / warm cream / muted rose
        sage: {
          50:  "#f5f8f4",
          100: "#e8efe4",
          200: "#cddcc5",
          300: "#a8c29a",
          400: "#7fa06f",
          500: "#5f8451",
          600: "#48683e",
          700: "#3a5433",
          800: "#30432b",
          900: "#293824",
        },
        cream:  "#faf6ef",
        sand:   "#efe7d6",
        rose:   "#c9837a",
        charcoal: "#1f2620",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        "fade-in": "fadeIn 1s ease-out forwards",
        "ken-burns": "kenBurns 20s ease-in-out infinite alternate",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        kenBurns: {
          "0%":   { transform: "scale(1) translate(0, 0)" },
          "100%": { transform: "scale(1.12) translate(-2%, -1%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%":      { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
