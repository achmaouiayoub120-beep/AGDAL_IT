import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.tile.openstreetmap.org",
  "font-src 'self' data:",
  "connect-src 'self' https://*.tile.openstreetmap.org",
  "media-src 'self' blob:",
  "frame-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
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
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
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
