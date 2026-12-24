import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SITE_CONFIG } from "@/content/site";
import { LEGAL } from "@/content/legal";

const SOLUTIONS_LINKS = [
  { label: "Toutes les solutions", href: "/solutions" },
  { label: "BabScan — Diagnostic", href: "/solutions/babscan" },
  { label: "BabInfra — Infrastructure", href: "/solutions/babinfra" },
  { label: "AGDAL Care — Suivi", href: "/solutions/agdal-care" },
  { label: "AGDAL Academy — Formation", href: "/solutions/agdal-academy" },
];

const RESOURCES_LINKS = [
  { label: "Études & Conseils", href: "/etudes-conseils" },
  { label: "Simulateur de résilience", href: "/demo" },
  { label: "Chiffres clés", href: "/chiffres-cles" },
  { label: "FAQ", href: "/faq" },
  { label: "Tarifs & engagements", href: "/tarifs" },
];

const COMPANY_LINKS = [
  { label: "À propos", href: "/a-propos" },
  { label: "Notre méthode", href: "/methode" },
  { label: "Expertises", href: "/expertises" },
  { label: "Trust Center", href: "/trust-center" },
  { label: "Contact", href: "/contact" },
];

function LocalTime() {
  const now = new Date();
  const formatted = new Intl.DateTimeFormat("fr-MA", {
    timeZone: "Africa/Casablanca",
    hour: "2-digit",
    minute: "2-digit",
  }).format(now);
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-[#B9C5E3]/70">
      <Clock className="h-3.5 w-3.5 text-[#F2B544]" aria-hidden="true" />
      Heure locale (Casablanca) : {formatted}
    </span>
  );
}

export function Footer() {
  const { contact } = SITE_CONFIG;
  return (
    <footer className="relative overflow-hidden border-t border-[#D6A849]/20 bg-[#010714] text-[#B9C5E3]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2B544]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 h-24 w-[96vw] -translate-x-1/2 rounded-[80%] bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,154,60,0.08),transparent_50%)]"
      />
      <div className="relative mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-6 py-10 sm:grid-cols-2 md:px-10 lg:grid-cols-4">
        <div className="space-y-4 col-span-1 sm:col-span-2 lg:col-span-1">
          <BrandLogo size="sm" />
          <p className="max-w-xs text-sm leading-relaxed text-[#B9C5E3]/80">
            AGDAL IT diagnostique, sécurise et accompagne les PME marocaines : diagnostic non
            intrusif, infrastructure, suivi contractuel et sensibilisation des équipes.
          </p>
          <LocalTime />
        </div>

        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#F2B544]">
            Solutions
          </h3>
          <ul className="space-y-1.5 text-[12px]">
            {SOLUTIONS_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#F2B544]">
            Ressources
          </h3>
          <ul className="space-y-1.5 text-[12px]">
            {RESOURCES_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#F2B544]">
            Entreprise
          </h3>
          <ul className="space-y-1.5 text-[12px]">
            {COMPANY_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#F2B544]">
            Contact
          </h3>
          <ul className="space-y-2.5 text-[12px]">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F2B544]" aria-hidden="true" />
              <span>{contact.addressLines.join(", ")}</span>
            </li>
            {contact.verified.email && (
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#F2B544]" aria-hidden="true" />
                <a href={`mailto:${contact.email}`} className="hover:text-white">
                  {contact.email}
                </a>
              </li>
            )}
            {contact.verified.phone && (
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-[#F2B544]" aria-hidden="true" />
                <a href={`tel:${contact.phone.replace(/\s+/g, "")}`} className="hover:text-white">
                  {contact.phone}
                </a>
              </li>
            )}
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F2B544]" aria-hidden="true" />
              <span>{contact.hours}</span>
            </li>
            <li>
              <Link
                href="/espace-client/login"
                className="inline-flex items-center gap-1.5 font-medium text-[#FFD879] hover:text-white"
              >
                Espace Client
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-6 py-3 text-[11px] text-[#B9C5E3]/70 sm:flex-row md:px-10">
          <p>
            © {new Date().getFullYear()} {LEGAL.companyName} — {LEGAL.address}. {LEGAL.status}.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/mentions-legales" className="hover:text-white">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="hover:text-white">
              Politique de confidentialité
            </Link>
            <Link href="/conditions" className="hover:text-white">
              Conditions d&apos;utilisation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
