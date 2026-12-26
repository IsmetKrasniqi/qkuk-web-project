import { defineConfig, normalizePath } from "vite";
import react from "@vitejs/plugin-react";

const folder = normalizePath(import.meta.dirname);

export default defineConfig({
  plugins: [react()],
  base: "./",
  publicDir: folder + "/public",
  cacheDir: folder + "/node_modules/.vite",
  resolve: {
    alias: {
      "react": folder + "/node_modules/react",
      "react-dom": folder + "/node_modules/react-dom"
    }
  },
  preview: { port: 5174 }
});
