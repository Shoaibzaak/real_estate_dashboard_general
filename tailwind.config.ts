import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef4ff",
          100: "#dbe8fe",
          200: "#bfd7fe",
          300: "#93bbfd",
          400: "#6096fa",
          500: "#3b76f6",
          600: "#2559eb",
          700: "#1d45d8",
          800: "#1e3aaf",
          900: "#0f2a5c",
          950: "#0a1c40",
        },
        whatsapp: {
          500: "#25d366",
          600: "#1da851",
          700: "#128c4b",
        },
        facebook: {
          500: "#1877f2",
          600: "#0d65d9",
          700: "#0b54b5",
        },
      },
      boxShadow: {
        card: "0 2px 12px rgba(15,23,42,0.06)",
      },
    },
  },
  plugins: [],
};
export default config;
