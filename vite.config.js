import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// JINKS is a frontend-only portfolio concept. Run TanStack Start with Vite's
// local Node runtime; do not start Cloudflare Workers or the Base44 platform.
export default defineConfig({
  plugins: [tanstackStart({ srcDirectory: "src" }), react()],
});
