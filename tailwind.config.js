/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        md: "2rem",
        lg: "3rem",
        xl: "4rem",
        "2xl": "5rem",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1440px",
      },
    },

    extend: {
      colors: {
        // Brand
        // primary: "#084463",
        primary: "#111827",
        secondary: "#6BB9D4",
        accent: "#FACC15",

        // Text
        text: "#F5F5F5",
        muted: "#A1A1AA",
        white: "#FFFFFF",

        // UI
        border: "#27272A",
        surface: "#111113",
        card: "#18181B",

        // Accent variations
        "accent-hover": "#EAB308",
        "accent-light": "#FEF08A",
        "accent-dark": "#CA8A04",

        // Status
        success: "#22C55E",
        warning: "#F59E0B",
        danger: "#EF4444",
        info: "#3B82F6",
      },

      fontFamily: {
        Outfit: ["Outfit", "sans-serif"],
        Poppins: ["Poppins", "sans-serif"],
      },
      //  body: ["Quicksand", "sans-serif"],
      // display: ["Outfit", "sans-serif"],
      // mono: ["JetBrains Mono", "monospace"],

      fontSize: {
        xs: ["0.75rem", { lineHeight: "1rem" }],
        sm: ["0.875rem", { lineHeight: "1.25rem" }],
        base: ["1rem", { lineHeight: "1.6rem" }],
        lg: ["1.125rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xl": ["1.5rem", { lineHeight: "2rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
        "4xl": ["2.25rem", { lineHeight: "2.5rem" }],
        "5xl": ["3rem", { lineHeight: "1.1" }],
        "6xl": ["3.75rem", { lineHeight: "1.05" }],
        "7xl": ["4.5rem", { lineHeight: "1" }],
        "8xl": ["6rem", { lineHeight: "0.95" }],
      },

      fontWeight: {
        regular: "400",
        medium: "500",
        semibold: "600",
        bold: "700",
        extrabold: "800",
      },

      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.025em",
        tight: "-0.015em",
        normal: "0",
        wide: "0.025em",
        wider: "0.05em",
        widest: "0.1em",
      },

      maxWidth: {
        "8xl": "90rem",
        "9xl": "100rem",
      },

      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        26: "6.5rem",
        30: "7.5rem",
        34: "8.5rem",
        38: "9.5rem",
      },

      borderRadius: {
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
        "4xl": "2.5rem",
      },

      boxShadow: {
        glow: "0 0 30px rgba(250, 204, 21, 0.15)",
        "glow-lg": "0 0 60px rgba(250, 204, 21, 0.20)",
        card: "0 10px 40px rgba(0, 0, 0, 0.25)",
        "card-hover": "0 20px 60px rgba(0, 0, 0, 0.35)",
        soft: "0 4px 20px rgba(0, 0, 0, 0.15)",
      },

      backgroundImage: {
        "accent-gradient": "linear-gradient(135deg, #FACC15 0%, #EAB308 100%)",

        "dark-gradient": "linear-gradient(135deg, #0D0D0D 0%, #18181B 100%)",

        "hero-gradient":
          "radial-gradient(circle at 70% 30%, rgba(250, 204, 21, 0.10), transparent 35%)",

        "grid-pattern":
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },

      backgroundSize: {
        grid: "50px 50px",
      },

      transitionDuration: {
        400: "400ms",
        600: "600ms",
        800: "800ms",
      },

      transitionTimingFunction: {
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
        premium: "cubic-bezier(0.16, 1, 0.3, 1)",
      },

      animation: {
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 20s linear infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
      },

      keyframes: {
        float: {
          "0%, 100%": {
            transform: "translateY(0)",
          },
          "50%": {
            transform: "translateY(-10px)",
          },
        },

        marquee: {
          "0%": {
            transform: "translateX(0)",
          },
          "100%": {
            transform: "translateX(-50%)",
          },
        },
      },
    },
  },

  plugins: [],
};
