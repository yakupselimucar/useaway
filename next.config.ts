import type { NextConfig } from "next";

/** GitHub Pages yalnız dosya sunar: site derleme anında düz HTML olarak `out/` klasörüne çıkar. */
const nextConfig: NextConfig = {
  output: "export",
  /** `/tr` için `tr/index.html` üretir; Pages klasör ile `tr.html` arasında kalmaz. */
  trailingSlash: true,
  /** Kök düzen `[lang]` altında olduğu için eşleşmeyen adreslerin 404 sayfası ayrı tanımlanır. */
  experimental: { globalNotFound: true },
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
