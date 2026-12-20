// URL publique canonique du site.
// Ne jamais utiliser un domaine non actif : par défaut, l'URL Vercel de production.
// À définir via NEXT_PUBLIC_SITE_URL le jour où le domaine officiel est branché.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://agdal-it.vercel.app"
).replace(/\/+$/, "");
