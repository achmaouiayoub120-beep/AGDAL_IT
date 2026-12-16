import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SITE_CONFIG } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-[#010714] border-t border-[#D6A849]/20 text-[#B9C5E3]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <BrandLogo size="sm" />
          <p className="text-xs leading-relaxed text-[#B9C5E3]/80 max-w-xs">
            Partenaire informatique de proximité pour les PME marocaines : diagnostic non intrusif, intégration cloud & infrastructure, suivi et formation.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F2B544] mb-3">
            Navigation
          </h3>
          <ul className="space-y-2 text-xs">
            <li><Link href="/" className="hover:text-white transition-colors">Accueil</Link></li>
            <li><Link href="/a-propos" className="hover:text-white transition-colors">À propos</Link></li>
            <li><Link href="/solutions" className="hover:text-white transition-colors">Nos Solutions</Link></li>
            <li><Link href="/expertises" className="hover:text-white transition-colors">Expertises</Link></li>
            <li><Link href="/etudes-conseils" className="hover:text-white transition-colors">Études & Conseils</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F2B544] mb-3">
            Solutions & Portail
          </h3>
          <ul className="space-y-2 text-xs">
            <li><Link href="/solutions/babscan" className="hover:text-white transition-colors">BabScan — Diagnostic</Link></li>
            <li><Link href="/solutions/babinfra" className="hover:text-white transition-colors">BabInfra — Cloud & Infra</Link></li>
            <li><Link href="/solutions/agdal-care" className="hover:text-white transition-colors">AGDAL Care — Support</Link></li>
            <li><Link href="/solutions/agdal-academy" className="hover:text-white transition-colors">AGDAL Academy — Formation</Link></li>
            <li><Link href="/espace-client/login" className="text-[#FFD879] hover:underline">Espace Client</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F2B544] mb-3">
            Coordonnées
          </h3>
          <ul className="space-y-2 text-xs">
            <li className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#F2B544] shrink-0 mt-0.5" />
              <span>{SITE_CONFIG.contact.addressLines.join(", ")}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#F2B544] shrink-0" />
              <a href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`} className="hover:text-white">
                {SITE_CONFIG.contact.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#F2B544] shrink-0" />
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-white">
                {SITE_CONFIG.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#B9C5E3]/75">
          <p>© {new Date().getFullYear()} AGDAL IT — Projet entrepreneurial EST Sidi Bennour · El Jadida, Maroc.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/mentions-legales" className="hover:text-white">Mentions légales</Link>
            <Link href="/confidentialite" className="hover:text-white">Politique de confidentialité</Link>
            <Link href="/conditions" className="hover:text-white">Conditions d&apos;utilisation</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
