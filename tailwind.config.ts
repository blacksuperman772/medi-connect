import type { Config } from "tailwindcss";

/**
 * MediConnect brand tokens, from the brand asset sheet.
 * Legacy names (brand.teal, brand.navy, surface.*) are retained as aliases
 * mapped onto the new palette so every existing page re-skins without edits.
 */
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Manrope", "system-ui", "sans-serif"],
        sans: ["Manrope", "system-ui", "sans-serif"],
      },
      colors: {
        // new, explicit brand scale
        ink: { DEFAULT: "#0A2540", soft: "#334E68", mute: "#6B7F94" },
        blue: { DEFAULT: "#0D6EFD", deep: "#0B5ED7" },
        green: { DEFAULT: "#00C896", deep: "#00A97C", dark: "#00875F" },
        mint: "#E6FBF3",
        canvas: "#F5F9FF",
        hair: "#E3EBF5",

        // legacy aliases, remapped to the new brand
        brand: {
          teal: "#00C896",
          teal2: "#00A97C",
          cyan: "#0D6EFD",
          green: "#00A97C",
          navy: "#0A2540",
          warm: "#F5F9FF",
        },
        text: {
          primary: "#0A2540",
          secondary: "#50657C",
          muted: "#8296AC",
        },
        surface: {
          card: "#FFFFFF",
          light: "#E6FBF3",
          border: "#E3EBF5",
        },
      },
      letterSpacing: { tightest: "-0.045em" },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "pulse-soft": {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.06)", opacity: "0.85" },
        },
        "dot-bounce": {
          "0%, 80%, 100%": { transform: "translateY(0)", opacity: "0.4" },
          "40%": { transform: "translateY(-4px)", opacity: "1" },
        },
      },
      animation: {
        "pulse-soft": "pulse-soft 2s ease-in-out infinite",
        "dot-bounce": "dot-bounce 1.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
