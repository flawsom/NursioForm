import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        nursio: {
          DEFAULT: "#1A7A3A",
          dark: "#145F2D",
          tint: "#EAF4EC",
          border: "#C5D6C9",
          rose: "#FFF0F5",
          danger: "#FFF3F3",
        },
      },
    },
  },
  plugins: [],
};
export default config;
