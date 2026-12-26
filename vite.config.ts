import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [
    react(),
    {
      name: "serve-prerendered-html",
      configurePreviewServer(server) {
        server.middlewares.use((req, _res, next) => {
          const [pathname, search] = (req.url ?? "").split("?");
          if (
            pathname &&
            pathname !== "/" &&
            !pathname.includes(".") &&
            !pathname.endsWith("/")
          ) {
            req.url = `${pathname}/index.html${search ? `?${search}` : ""}`;
          } else if (
            pathname &&
            pathname !== "/" &&
            pathname.endsWith("/") &&
            !pathname.includes(".")
          ) {
            req.url = `${pathname}index.html${search ? `?${search}` : ""}`;
          }
          next();
        });
      },
    },
  ],
  server: {
    port: 8080,
  },
  build: {
    outDir: isSsrBuild ? "dist-ssr" : "dist",
  },
}));
