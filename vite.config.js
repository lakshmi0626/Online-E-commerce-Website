import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // The original project keeps JSX in .js files; tell Vite to parse those files as JSX.
  esbuild: {
    loader: "jsx",
    include: /\\.js$/,
    exclude: /node_modules/
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/test-setup.js",
    clearMocks: true
  }
});