import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // پس‌زمینه‌های تیره
        base: {
          900: "#0a0a0f",
          800: "#0f0f16",
          700: "#16161d",
          600: "#1d1d27",
          500: "#262633",
        },
        // اکسنت‌ها
        accent: {
          DEFAULT: "#6366f1", // بنفش-آبی نئونی
          cyan: "#06b6d4", // فیروزه‌ای
        },
      },
      fontFamily: {
        sans: ["var(--font-vazir)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "accent-gradient": "linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)",
        "hero-glow":
          "radial-gradient(60% 60% at 50% 0%, rgba(99,102,241,0.25) 0%, rgba(6,182,212,0.08) 45%, transparent 100%)",
      },
      boxShadow: {
        glow: "0 0 24px rgba(99,102,241,0.25)",
        "glow-cyan": "0 0 24px rgba(6,182,212,0.25)",
        card: "0 8px 30px rgba(0,0,0,0.35)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
