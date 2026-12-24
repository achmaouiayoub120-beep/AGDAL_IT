import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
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
  preload: false,
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF6EC" },
    { media: "(prefers-color-scheme: dark)", color: "#020B1D" },
  ],
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://agdal-it.vercel.app"),
  title: {
    default: "AGDAL IT — La confiance comme infrastructure.",
    template: "%s | AGDAL IT",
  },
  description:
    "AGDAL IT, projet marocain en pré-création (siège envisagé à El Jadida), prépare cinq offres pour les TPE/PME de 5 à 100 postes : BabScan gratuit, BabInfra, AGDAL Lab, AGDAL Care et AGDAL Academy.",
  keywords: [
    "AGDAL IT",
    "cybersécurité Maroc",
    "cloud PME Maroc",
    "El Jadida",
    "BabScan",
    "BabInfra",
    "AGDAL Lab",
    "AGDAL Care",
    "AGDAL Academy",
  ],
  openGraph: {
    type: "website",
    locale: "fr_MA",
    siteName: "AGDAL IT",
    title: "AGDAL IT — La confiance comme infrastructure.",
    description:
      "Cybersécurité, cloud et infrastructure pour les TPE/PME marocaines. BabScan : pré-diagnostic gratuit de 60 minutes, synthèse sous 48 h ouvrées.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AGDAL IT — La confiance comme infrastructure.",
    description:
      "BabScan gratuit, BabInfra, AGDAL Lab, AGDAL Care, AGDAL Academy : cinq offres pour les TPE/PME marocaines de 5 à 100 postes.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AGDAL IT",
    slogan: "La confiance comme infrastructure.",
    url: "https://agdal-it.vercel.app",
    email: "contact@agdal-it.ma",
    telephone: "+212629149533",
    address: {
      "@type": "PostalAddress",
      addressLocality: "El Jadida",
      addressCountry: "MA",
    },
  };

  return (
    <html lang="fr-MA" suppressHydrationWarning data-theme="dark" className={`${poppins.variable} ${caveat.variable}`}>
      <body className="antialiased selection:bg-[#F2B544]/30 selection:text-[#FFD879]">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('agdal-theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='dark';}})();",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
        {children}
      </body>
    </html>
  );
}
