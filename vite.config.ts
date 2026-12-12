import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import viteTsconfigPaths from "vite-tsconfig-paths";

// The site is two pages: index.html is the static landing (the design kit under public/assets, no
// React) and app.html is the React shell that the router drives at /play, /login, /leagues/... etc.
// In production public/_redirects sends every other path to app.html; this plugin does the same
// in the dev server, so a deep link such as /leagues/3 opens the app and not the landing.
function spaFallbackToApp(): Plugin {
  return {
    name: "bollette:spa-fallback-to-app",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = (req.url ?? "/").split("?")[0];
        const isFile = /\.[a-z0-9]+$/i.test(url);
        const isVite = url.startsWith("/@") || url.startsWith("/src/") || url.startsWith("/node_modules/");
        const isPublic = existsSync(resolve(__dirname, "public", `.${url}`));
        if (url !== "/" && !isFile && !isVite && !isPublic) req.url = "/app.html";
        next();
      });
    },
  };
}

export default defineConfig({
  // "/" so the hashed bundles resolve from any route depth (/leagues/3 included)
  base: "/",
  plugins: [react(), viteTsconfigPaths(), tailwindcss(), spaFallbackToApp()],
  build: {
    // the kit lives in public/assets, so the hashed bundles get a folder of their own
    assetsDir: "bundle",
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        app: resolve(__dirname, "app.html"),
      },
    },
  },
  server: {
    // this ensures that the browser opens upon server start
    open: true,
    // this sets a default port to 3000
    port: 3000,
  },
});
