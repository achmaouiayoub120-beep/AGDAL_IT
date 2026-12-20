import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import localFont from "next/font/local";
import { SITE_URL } from "@/lib/site-url";
import "./globals.css";

const poppins = localFont({
  src: [
    { path: "./fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-400-ext.woff2", weight: "400", style: "normal" },
    { path: "./fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/poppins-500-ext.woff2", weight: "500", style: "normal" },
    { path: "./fonts/poppins-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-600-ext.woff2", weight: "600", style: "normal" },
    { path: "./fonts/poppins-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/poppins-700-ext.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

const caveat = localFont({
  src: [
    { path: "./fonts/caveat-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/caveat-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-caveat",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#020B1D",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AGDAL IT — La confiance comme infrastructure.",
    template: "%s | AGDAL IT",
  },
  description:
    "AGDAL IT accompagne les PME marocaines avec des solutions innovantes en cybersécurité, cloud et infrastructure à El Jadida et partout au Maroc.",
  keywords: [
    "AGDAL IT",
    "cybersécurité Maroc",
    "cloud PME Maroc",
    "El Jadida",
    "BabScan",
    "BabInfra",
    "AGDAL Care",
    "AGDAL Academy",
  ],
  openGraph: {
    type: "website",
    locale: "fr_MA",
    siteName: "AGDAL IT",
    title: "AGDAL IT — La confiance comme infrastructure.",
    description:
      "Solutions de cybersécurité, cloud, infrastructure et accompagnement de proximité pour les PME marocaines.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AGDAL IT",
    slogan: "La confiance comme infrastructure.",
    url: SITE_URL,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Sidi Bennour",
      addressRegion: "Province d'El Jadida",
      addressCountry: "MA",
    },
  };

  return (
    <html lang="fr-MA" className={`${poppins.variable} ${caveat.variable} dark`}>
      <body className="antialiased selection:bg-[#F2B544]/30 selection:text-[#FFD879]">
        <script
          type="application/ld+json"
          nonce={nonce}
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
        {children}
      </body>
    </html>
  );
}
