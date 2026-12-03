import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/config/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-violet": "#6D28D9",
        "brand-lime": "#84CC16",
        "brand-magenta": "#EC4899",
        "brand-amber": "#F59E0B",
        "light-primary": "#5300B7",
        "light-on-primary": "#FFFFFF",
        "light-primary-container": "#6D28D9",
        "light-on-primary-container": "#FFFFFF",
        "light-secondary": "#3F6A00",
        "light-on-secondary": "#FFFFFF",
        "light-secondary-container": "#AEF35E",
        "light-on-secondary-container": "#1E3700",
        "light-tertiary": "#81004C",
        "light-on-tertiary": "#FFFFFF",
        "light-tertiary-container": "#AB0467",
        "light-on-tertiary-container": "#FFFFFF",
        "light-error": "#BA1A1A",
        "light-on-error": "#FFFFFF",
        "light-error-container": "#FFDAD6",
        "light-on-error-container": "#93000A",
        "light-background": "#FEF7FF",
        "light-on-background": "#1D1A24",
        "light-surface": "#FEF7FF",
        "light-surface-dim": "#DFD7E5",
        "light-surface-bright": "#FEF7FF",
        "light-surface-container-lowest": "#FFFFFF",
        "light-surface-container-low": "#F9F1FF",
        "light-surface-container": "#F3EBF9",
        "light-surface-container-high": "#EDE5F3",
        "light-surface-container-highest": "#E8E0EE",
        "light-on-surface": "#1D1A24",
        "light-surface-variant": "#E9DFF4",
        "light-on-surface-variant": "#4A4455",
        "light-outline": "#7B7486",
        "light-outline-variant": "#CCC3D7",
        "light-inverse-surface": "#332F39",
        "light-inverse-on-surface": "#F6EEFC",
        "light-inverse-primary": "#D3BBFF",
      },
      borderRadius: {
        sm: "6px",
        DEFAULT: "12px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        section: "64px",
        "section-lg": "80px",
        "page-margin": "20px",
      },
      fontFamily: {
        display: ['"Poppins"', "sans-serif"],
        headline: ['"Poppins"', "sans-serif"],
        title: ['"Poppins"', "sans-serif"],
        body: ['"Commissioner"', "sans-serif"],
        label: ['"Poppins"', "sans-serif"],
        mono: ['"Spline Sans Mono"', "monospace"],
      },
      fontSize: {
        "display-lg": [
          "56px",
          { lineHeight: "62px", letterSpacing: "-1px", fontWeight: "800" },
        ],
        "display-lg-mobile": [
          "32px",
          { lineHeight: "38px", letterSpacing: "-0.5px", fontWeight: "800" },
        ],
        "headline-lg": [
          "38px",
          { lineHeight: "46px", letterSpacing: "-0.5px", fontWeight: "700" },
        ],
        "headline-lg-mobile": [
          "28px",
          { lineHeight: "34px", letterSpacing: "-0.25px", fontWeight: "700" },
        ],
        "headline-md": [
          "24px",
          { lineHeight: "32px", letterSpacing: "-0.25px", fontWeight: "700" },
        ],
        "title-lg": [
          "20px",
          { lineHeight: "28px", letterSpacing: "0px", fontWeight: "600" },
        ],
        "title-md": [
          "16px",
          { lineHeight: "24px", letterSpacing: "0px", fontWeight: "600" },
        ],
        "body-lg": [
          "17px",
          { lineHeight: "28px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "body-md": [
          "15px",
          { lineHeight: "24px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "body-sm": [
          "13px",
          { lineHeight: "20px", letterSpacing: "0px", fontWeight: "400" },
        ],
        "label-lg": [
          "15px",
          { lineHeight: "20px", letterSpacing: "0.1px", fontWeight: "600" },
        ],
        "label-md": [
          "13px",
          { lineHeight: "18px", letterSpacing: "0.2px", fontWeight: "600" },
        ],
        "label-sm": [
          "12px",
          { lineHeight: "16px", letterSpacing: "0.4px", fontWeight: "500" },
        ],
      },
      transitionDuration: {
        "state-change": "150ms",
        "surface-enter": "280ms",
        "surface-exit": "180ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
        "surface-exit": "cubic-bezier(0.3, 0, 1, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
