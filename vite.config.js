 
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { vitePrerenderPlugin } from "vite-prerender-plugin";
import {
  INDEXABLE_TEAM_PROFILE_SLUGS,
  PAGE_SEO,
  SITE_URL,
  TEAM_PROFILE_SLUGS,
} from "./src/seoConfig.js";

const articlePaths = [
  "/affaire",
  "/securite",
  "/penal",
  "/fiscalite",
  "/minier",
  "/famille",
  "/cession-parts-sarl",
];
const indexableProfilePaths = INDEXABLE_TEAM_PROFILE_SLUGS.map(
  (slug) => `/equipe-cabinet/${slug}`
);
const publicPaths = [
  ...new Set([
    ...Object.keys(PAGE_SEO),
    ...articlePaths,
    ...indexableProfilePaths,
  ]),
];
const profileRoutes = TEAM_PROFILE_SLUGS.map(
  (slug) => `/equipe-cabinet/${slug}`
);
const prerenderRoutes = [
  ...new Set([
    ...publicPaths.filter((path) => path !== "/"),
    ...profileRoutes,
  ]),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${publicPaths
  .map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`)
  .join("\n")}
</urlset>
`;

export default defineConfig({
  plugins: [
    react(),
    {
      name: "aod-search-files",
      generateBundle() {
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: sitemap,
        });
      },
    },
    vitePrerenderPlugin({
      renderTarget: "#root",
      prerenderScript: fileURLToPath(
        new URL("./src/prerender.jsx", import.meta.url)
      ),
      additionalPrerenderRoutes: prerenderRoutes,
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
