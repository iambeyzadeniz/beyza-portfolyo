import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Yayında site /beyza-portfolyo/ altında durur, geliştirirken kökte.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/beyza-portfolyo/" : "/",
  plugins: [react()],
  build: { chunkSizeWarningLimit: 1200 },
}));
