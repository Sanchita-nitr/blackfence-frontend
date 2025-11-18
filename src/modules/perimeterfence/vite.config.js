// src/modules/perimeterfence/vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

console.log('=== PERIMETERFENCE VITE CONFIG ===');
console.log('__dirname:', __dirname);
console.log('Resolved src path:', path.resolve(__dirname, "src"));
console.log('Files in src dir:', require('fs').readdirSync(path.resolve(__dirname, "src")));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});