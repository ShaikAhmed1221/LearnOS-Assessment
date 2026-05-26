import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  darkMode: "class",

  theme: {
    extend: {
      colors: {
        bg: {
          base: "#0a0a0f",
          surface: "#0f1117",
          elevated: "#161922",
          border: "#1e2430",
          muted: "#1a1f2e",
          overlay: "rgba(10, 10, 15, 0.8)",
        },

        accent: {
          cyan: {
            DEFAULT: "#06b6d4",
            light: "#22d3ee",
            dark: "#0891b2",
            glow: "rgba(6, 182, 212, 0.2)",
          },
          violet: {
            DEFAULT: "#8b5cf6",
            light: "#a78bfa",
            dark: "#7c3aed",
            glow: "rgba(139, 92, 246, 0.2)",
          },
          blue: {
            DEFAULT: "#3b82f6",
            light: "#60a5fa",
            dark: "#2563eb",
            glow: "rgba(59, 130, 246, 0.2)",
          },
          emerald: {
            DEFAULT: "#10b981",
            light: "#34d399",
            dark: "#059669",
            glow: "rgba(16, 185, 129, 0.2)",
          },
          amber: {
            DEFAULT: "#f59e0b",
            light: "#fbbf24",
            dark: "#d97706",
            glow: "rgba(245, 158, 11, 0.2)",
          },
          rose: {
            DEFAULT: "#f43f5e",
            light: "#fb7185",
            dark: "#e11d48",
            glow: "rgba(244, 63, 94, 0.2)",
          },
        },

        text: {
          primary: "#f1f5f9",
          secondary: "#cbd5e1",
          tertiary: "#94a3b8",
          muted: "#64748b",
          inverse: "#0f172a",
        },

        success: "#10b981",
        warning: "#f59e0b",
        error: "#ef4444",
        info: "#3b82f6",
      },

      fontFamily: {
        display: ["var(--font-jetbrains)", "monospace", "system-ui"],
      },

      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "0.875rem" }],
        "3xl": [
          "1.875rem",
          { lineHeight: "2.25rem", letterSpacing: "-0.02em" },
        ],
        "4xl": ["2.25rem", { lineHeight: "2.5rem", letterSpacing: "-0.02em" }],
        "5xl": ["3rem", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
      },

      spacing: {
        "18": "4.5rem",
        "88": "22rem",
        "128": "32rem",
      },

      backgroundImage: {
        "glow-cyan":
          "radial-gradient(ellipse at center, rgba(6, 182, 212, 0.15) 0%, transparent 70%)",
        "glow-violet":
          "radial-gradient(ellipse at center, rgba(139, 92, 246, 0.15) 0%, transparent 70%)",
        "glow-blue":
          "radial-gradient(ellipse at center, rgba(59, 130, 246, 0.15) 0%, transparent 70%)",
        "glow-emerald":
          "radial-gradient(ellipse at center, rgba(16, 185, 129, 0.15) 0%, transparent 70%)",
        noise: "url('/noise.svg')",
        "grid-pattern":
          "linear-gradient(rgba(30, 36, 48, 0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(30, 36, 48, 0.4) 1px, transparent 1px)",
        "dots-pattern":
          "radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },

      backgroundSize: {
        grid: "40px 40px",
        dots: "20px 20px",
      },

      boxShadow: {
        "glow-cyan":
          "0 0 20px rgba(6, 182, 212, 0.3), 0 0 60px rgba(6, 182, 212, 0.1)",
        "glow-violet":
          "0 0 20px rgba(139, 92, 246, 0.3), 0 0 60px rgba(139, 92, 246, 0.1)",
        "glow-blue":
          "0 0 20px rgba(59, 130, 246, 0.3), 0 0 60px rgba(59, 130, 246, 0.1)",
        "glow-emerald":
          "0 0 20px rgba(16, 185, 129, 0.3), 0 0 60px rgba(16, 185, 129, 0.1)",
        card: "0 4px 24px rgba(0, 0, 0, 0.4), 0 1px 0 rgba(255, 255, 255, 0.04) inset",
        "card-hover":
          "0 8px 40px rgba(0, 0, 0, 0.6), 0 1px 0 rgba(255, 255, 255, 0.06) inset",
        "card-active":
          "0 2px 12px rgba(0, 0, 0, 0.5), 0 1px 0 rgba(255, 255, 255, 0.04) inset",
        sm: "0 1px 2px 0 rgba(0, 0, 0, 0.3)",
        md: "0 4px 6px -1px rgba(0, 0, 0, 0.4)",
        lg: "0 10px 15px -3px rgba(0, 0, 0, 0.5)",
        xl: "0 20px 25px -5px rgba(0, 0, 0, 0.6)",
        "2xl": "0 25px 50px -12px rgba(0, 0, 0, 0.7)",
        "inner-light": "inset 0 1px 1px rgba(255, 255, 255, 0.05)",
        "inner-dark": "inset 0 1px 3px rgba(0, 0, 0, 0.3)",
      },

      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "pulse-fast": "pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        shimmer: "shimmer 2s linear infinite",
        float: "float 6s ease-in-out infinite",
        "float-fast": "float 3s ease-in-out infinite",
        "streak-glow": "streak-glow 2s ease-in-out infinite",
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        "slide-down": "slideDown 0.4s ease-out",
        "scale-in": "scaleIn 0.3s ease-out",
        "spin-slow": "spin 3s linear infinite",
        "ping-slow": "ping 2s cubic-bezier(0, 0, 0.2, 1) infinite",
      },

      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "streak-glow": {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },

      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },

      borderWidth: {
        "3": "3px",
      },

      transitionTimingFunction: {
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        bounce: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
      },

      transitionDuration: {
        "0": "0ms",
        "2000": "2000ms",
      },

      letterSpacing: {
        tighter: "-0.02em",
        tight: "-0.01em",
        normal: "0",
        wide: "0.01em",
        wider: "0.02em",
        widest: "0.05em",
      },

      lineHeight: {
        tighter: "1.1",
        tight: "1.2",
        snug: "1.3",
        normal: "1.5",
        relaxed: "1.625",
        loose: "2",
      },

      zIndex: {
        hide: "-1",
        auto: "auto",
        base: "0",
        dock: "10",
        dropdown: "1000",
        sticky: "1100",
        banner: "1200",
        overlay: "1300",
        modal: "1400",
        popover: "1500",
        toast: "1600",
        tooltip: "1700",
      },
    },
  },

  plugins: [],
};

export default config;
