import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "./", // Important! ensures assets load correctly on static hosts
  build: {
    outDir: "dist",
  },
});
