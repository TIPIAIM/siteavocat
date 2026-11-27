 
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { vitePrerenderPlugin } from "vite-prerender-plugin";

export default defineConfig({
  plugins: [
    react(),
    vitePrerenderPlugin({
      renderTarget: "#root",
      prerenderScript: fileURLToPath(
        new URL("./src/prerender.jsx", import.meta.url)
      ),
      additionalPrerenderRoutes: [
        "/affaire",
        "/securite",
        "/penal",
        "/fiscalite",
        "/minier",
        "/famille",
        "/equipe-cabinet",
        "/apropos",
      ],
    }),
  ],
  server: { host: true },
  build: {
    outDir: "dist",
    chunkSizeWarningLimit: 3000,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom", "aos"],
        },
      },
    },
  },
});
