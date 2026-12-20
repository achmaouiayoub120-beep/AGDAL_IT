import type { NextConfig } from "next";

if (process.env.NODE_ENV === "production") {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.trim().length < 32) {
    throw new Error(
      "AUTH_SECRET est obligatoire au build de production (32 caractères minimum)."
    );
  }
}

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  { key: "Origin-Agent-Cluster", value: "?1" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  outputFileTracingIncludes: {
    "/api/jury/business-plan": ["./private/**/*"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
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
      { source: "/dossier", destination: "/a-propos", statusCode: 301 },
      { source: "/presentation", destination: "/a-propos", statusCode: 301 },
      { source: "/feuille-de-route", destination: "/a-propos", statusCode: 301 },
      { source: "/marche", destination: "/chiffres-cles", statusCode: 301 },
      { source: "/sources", destination: "/chiffres-cles", statusCode: 301 },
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
