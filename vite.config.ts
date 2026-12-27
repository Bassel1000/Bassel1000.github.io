import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { agentNativePlugin } from "./src/agent/viteAgentPlugin";

// https://vite.dev/config/
export default defineConfig({
  base: "./",
  plugins: [react(), agentNativePlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom"],
          "vendor-motion": ["framer-motion"],
          "vendor-three": ["three"],
          "vendor-icons": ["lucide-react"],
        },
      },
    },
  },
});
