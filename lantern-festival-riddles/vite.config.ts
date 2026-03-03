import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  const apiBase = env.VITE_API_BASE_URL || "http://localhost:3000";

  return {
    plugins: [react(), tailwindcss()],
    define: {
      "process.env.GEMINI_API_KEY": JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "."),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== "true",
      // 开发时将 /api 和 /health 代理到 Rust 后端
      proxy: {
        "/api": {
          target: apiBase,
          changeOrigin: true,
        },
        "/health": {
          target: apiBase,
          changeOrigin: true,
        },
      },
    },
  };
});
