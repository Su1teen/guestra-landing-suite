import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";

/** Дизайн-система «Стекло» — та же, что в приложении Guestra Academy (нейтрали Apple, акцент «Лёд»). */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}", "!./src/legacy/**"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter Variable"', "Inter", "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
        display: ['"Inter Tight Variable"', '"Inter Variable"', "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
      colors: {
        canvas: "#F5F5F7",
        surface: "#FFFFFF",
        ink: { DEFAULT: "#1D1D1F", soft: "#3A3A3F" },
        mute: "#6E6E73",
        line: "rgba(0,0,0,0.08)",
        ice: { DEFAULT: "#5CC8FF", deep: "#1E8BC3", soft: "#E3F5FF" },
        night: { DEFAULT: "#000000", 2: "#161618", 3: "#1F1F22", mute: "#98989D" },
        danger: "#C8372D",
        /* переменные shadcn/ui для компонентов из src/components/ui */
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))" },
        secondary: { DEFAULT: "hsl(var(--secondary))", foreground: "hsl(var(--secondary-foreground))" },
        muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
        accent: { DEFAULT: "hsl(var(--accent))", foreground: "hsl(var(--accent-foreground))" },
        destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
        popover: { DEFAULT: "hsl(var(--popover))", foreground: "hsl(var(--popover-foreground))" },
        card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      letterSpacing: {
        display: "-0.045em",
        title: "-0.03em",
      },
      maxWidth: {
        site: "1200px",
      },
      keyframes: {
        "accordion-down": { from: { height: "0" }, to: { height: "var(--radix-accordion-content-height)" } },
        "accordion-up": { from: { height: "var(--radix-accordion-content-height)" }, to: { height: "0" } },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [tailwindcssAnimate],
} satisfies Config;
