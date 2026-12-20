// Source unique des informations légales. Ne jamais inventer RC, ICE, IF, capital ou adresse.
// Tant qu'un champ est vide, l'interface affiche « Société en cours de constitution »
// et masque le bloc de contact correspondant.

export const LEGAL = {
  companyName: "AGDAL IT",
  legalForm: "",
  capital: "",
  rc: "",
  ice: "",
  if: "",
  address: "Sidi Bennour, province d'El Jadida, Maroc",
  publicationDirector: "",
  host: "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
  cndpDeclaration: "",
  email: "",
  phone: "",
  status: "Société en cours de constitution",
  isRegistered: false,
} as const;

export function legalValue(value: string): string {
  return value.trim().length > 0 ? value : LEGAL.status;
}
