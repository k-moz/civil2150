import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base: "./" builds with relative asset paths, so the site works on GitHub Pages
// under any repository name (e.g. https://k-moz.github.io/civil2150/).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "./",
});
