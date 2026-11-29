import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0b0d0c",
        panel: "#151917",
        line: "#232a26",
        brand: "#22c55e",
      },
    },
  },
  plugins: [],
};
export default config;
