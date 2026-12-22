import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ command, mode, isPreview }) => ({
  // Vercel serves the site at the domain root (it sets VERCEL=1 during builds).
  // GitHub Pages serves it at https://nibear01.github.io/Portfolio/, so other
  // builds and `vite preview` use that path. `npm run dev` stays at /.
  base: process.env.VERCEL ? "/" : command === "build" || isPreview ? "/Portfolio/" : "/",
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
