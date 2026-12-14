import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// The SSR pass only needs the app markup; copying public/ into dist-ssr would
// duplicate every image for no reason, so that pass runs with `--mode ssr` and
// skips the public folder.
export default defineConfig(({ mode }) => ({
  publicDir: mode === "ssr" ? false : "public",
  plugins: [react(), tailwindcss()],
}));
