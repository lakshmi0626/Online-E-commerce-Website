import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Existing components use JSX in .js files; parse those files with the JSX loader.
  esbuild: {
    loader: "jsx",
    include: /\.js$/,
    exclude: /node_modules/
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/test-setup.js",
    clearMocks: true
  }
});
