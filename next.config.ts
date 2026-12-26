import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Sitio 100 % estático: se exporta a /out y Cloudflare lo sirve como archivos.
  output: "export",
  trailingSlash: true,
  // Sin servidor no hay quien reduzca imágenes: ya van listas en public/img.
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
