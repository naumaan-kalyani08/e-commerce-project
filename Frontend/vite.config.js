import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: ["babel-plugin-react-compiler"], // ✔ ONLY babel plugin
      },
    }),
    tailwindcss(), // ✔ Tailwind as its own Vite plugin
  ],
});
