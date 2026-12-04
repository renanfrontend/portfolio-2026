import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Builds de validação usam outra pasta para não corromper o cache de um "next dev" em execução.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // Navegadores e robôs ainda pedem /favicon.ico; o ícone oficial é o SVG.
  async redirects() {
    return [{ source: "/favicon.ico", destination: "/icon.svg", permanent: true }];
  },
  // Xadrez Quest: app Expo exportado em public/xadrez. Arquivos existentes são servidos antes;
  // qualquer outra rota do app (ex.: /xadrez/convite/K7Q2MD) cai no index.html da SPA.
  async rewrites() {
    return [
      { source: "/xadrez", destination: "/xadrez/index.html" },
      { source: "/xadrez/:path*", destination: "/xadrez/index.html" },
    ];
  },
  images: {
    // Capas dos projetos importados do GitHub: captura do site ou, sem site, o cartão do repositório.
    remotePatterns: [
      { protocol: "https", hostname: "opengraph.githubassets.com" },
      // Capas de projetos com site no ar: captura da página publicada.
      { protocol: "https", hostname: "image.thum.io" },
    ],
  },
  experimental: {
    // O layout raiz fica em app/[locale]; URLs sem rota usam app/global-not-found.tsx.
    globalNotFound: true,
  },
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
