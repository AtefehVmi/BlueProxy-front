import type { Config } from "tailwindcss";

export default {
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
        lightBlue: "#1290FF",
        grey: "#F5F5F5",
      },
      maxWidth: { 1310: "1310px", 1404: "1404px", 1512: "1512px" },
      boxShadow: {
        button:
          "0px 4px 4.4px 0px #191F2F inset, 0px 8px 13px -6px #10141E4A, 0px 1px 0px 0px #05070A",
        "button-secondary":
          "0px 6px 5px -5px #B5B5B53B, 0px 1px 0px 0px #DEDEDE",
      },
      backgroundImage: {
        "button-gradient": "linear-gradient(180deg, #EDEDED 0%, #EBEBEB 100%)",
      },
      fontSize: { 45: ["45px", "59px"], 10: ["10px", "13px"] },
    },
  },
  plugins: [],
} satisfies Config;
