import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/modules/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        dmsans: ["var(--font-instrumentsans)", "sans-serif"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        deepBlue: "#10141E",
        deepBlue2: "#1A1A1A",
        lightBlue: "#1290FF",
        lightGreen: "#12FF89",
        lightRed: "#F94C86",
        grey: "#F5F5F5",
        grey2: "#F7F7F8",
        grey3: "#B1B1B1",
        grey4: "#505050",
        grey5: "#FCFCFC",
        grey6: "#5B5B5B",
        grey7: "#F4F4F4",
        grey8: "#979797",
        "border-gray": "#E2E2E2",
        "border-gray-2": "#E9E9E9",
        "border-gray-3": "#F5F6F7",
        "border-grey-4": "#F2F2F2",
        darkBlue: "#192133",
        lightBlue2: "#ECF7FC",
        borderBlue: "#E0F2FA",
        borderGreen: "#D2F4E1",
        borderRed: "#F4D2DD",
        lightBlue3: "#6CA4BE",
        lightBlue4: "#F3F9FC",
        lightBlue5: "#E9F2F7",
        lightBlue6: "#DCF0F9",
        lightGreen1: "#95E4B8",
        lightGreen2: "#F3FCF7",
        lightGreen3: "#E7F9EF",
        lightRed3: "#F9E7ED",
        lightRed1: "#E599B3",
        lightRed2: "#FCF3F6",
        dark: {
          200: "#1F1F1F",
          300: "#2B2B2B",
          400: "#373737",
          DEFAULT: "#0B0B0B",
        },
        border: {
          "dark-200": "#353535",
          "dark-300": "#404040",
          "dark-400": "#313131",
          "dark-500": "#2A2A2A",
          "dark-600": "#2D2D2D",
          "dark-700": "#606060",
        },
        primary: {
          dark: "#1290FF",
        },
        button: { "dark-1": "#111621", "dark-2": "#EDEDED" },
      },
      maxWidth: {
        1310: "1310px",
        1404: "1404px",
        1512: "1512px",
        1040: "1040px",
      },
      boxShadow: {
        button:
          "0px 4px 4.4px 0px #191F2F inset, 0px 8px 13px -6px #10141E4A, 0px 1px 0px 0px #05070A",
        "button-secondary":
          "0px 6px 5px -5px #B5B5B53B, 0px 1px 0px 0px #DEDEDE",
        "feature-card": "0px 11px 9px -12px #C5C5C540",
        "feature-card-icon":
          "0px 8px 3.4px -6px #8A8A8A80, 0px 1px 0px 0px #0D121B, 0px 1px 0px 0px #283552",
        "tag-border": "0px 2px 2px -2px #DDDDDD52",
        "tab-shadow": "0px 7px 1.5px -6px #D6D6D62B",
        "dark-button":
          "0px 8px 13px -6px #10141E4A, 0px 1px 0px 0px #FFFFFF, 0px 4px 4.4px 0px #242424",
        "search-input": "0px 0px 12px 0px #82828240",
        "proxy-menu": "0px 0px 12px 0px #B8B8B840",
        "proxy-menu-dark": "0px 0px 12px 0px #00000040",
      },
      backgroundImage: {
        "services-dark":
          "linear-gradient(270deg, rgba(11, 11, 11, 0) 0%, #0B0B0B 100%)",
        "button-gradient": "linear-gradient(180deg, #EDEDED 0%, #EBEBEB 100%)",
        "blue-linear":
          "linear-gradient(270deg, rgba(236, 247, 252, 0) 0%, #ECF7FC 100%)",
        "pink-linear":
          "linear-gradient(270deg, rgba(252, 236, 243, 0) 0%, #FCECF3 100%)",
        "green-linear":
          "linear-gradient(270deg, rgba(236, 252, 240, 0) 0%, #ECFCF0 100%)",
        "contact-bg": "url('/products/contact-bg.png')",
      },
      fontSize: {
        45: ["45px", "59px"],
        10: ["10px", "13px"],
        22: "22px",
        13: ["13px", "16px"],
      },
      gap: { 23: "23px" },
      margin: { 89: "89px" },
      screens: { 1800: "1800px" },
      keyframes: {
        scrollRight: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
      animation: {
        scrollRight: "scrollRight 20s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
