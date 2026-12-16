import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/about", destination: "/a-propos", permanent: false },
      { source: "/ressources", destination: "/etudes-conseils", permanent: false },
      { source: "/client/login", destination: "/espace-client/login", permanent: false },
      { source: "/client/dashboard", destination: "/espace-client", permanent: false },
      { source: "/client/tickets", destination: "/espace-client/tickets", permanent: false },
      { source: "/client/services", destination: "/espace-client/services", permanent: false },
      { source: "/client/invoices", destination: "/espace-client/factures", permanent: false },
      { source: "/client/contracts", destination: "/espace-client/contrats", permanent: false },
      { source: "/client/reports", destination: "/espace-client/rapports", permanent: false },
      { source: "/client/support", destination: "/espace-client/support", permanent: false },
      { source: "/client/settings", destination: "/espace-client/parametres", permanent: false },
    ];
  },
};

export default nextConfig;
