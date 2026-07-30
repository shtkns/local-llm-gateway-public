import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  const frontendPort = Number(env.VITE_FRONTEND_PORT) || 5173;

  return {
    plugins: [react()],
    server: {
      port: frontendPort,
      strictPort: true,
    },
  };
});
