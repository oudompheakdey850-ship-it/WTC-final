import { defineConfig, loadEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  // Pass '.' instead of process.cwd() to avoid using 'process'
  const env = loadEnv(mode, ".", "");

  return {
    plugins: [tailwindcss()],
    base: env.VITE_BASE_PATH || "/",
  };
});
