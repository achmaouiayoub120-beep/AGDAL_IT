import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SITE_CONFIG } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#D6A849]/20 bg-[#010714] text-[#B9C5E3]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2B544]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 left-1/2 h-[24rem] w-[110vw] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,154,60,0.10),transparent_58%)]"
      />
      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
        <div className="space-y-3">
          <BrandLogo size="sm" />
          <p className="text-xs leading-relaxed text-[#B9C5E3] max-w-xs">
            Interlocuteur informatique de proximité pour les PME marocaines : diagnostic non intrusif, intégration cloud & infrastructure, suivi et formation.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F2B544] mb-3">
            Solutions
          </h3>
          <ul className="space-y-2 text-xs">
            <li><Link prefetch={false} href="/solutions" className="hover:text-white transition-colors">Nos solutions</Link></li>
            <li><Link prefetch={false} href="/solutions/babscan" className="hover:text-white transition-colors">BabScan — Diagnostic</Link></li>
            <li><Link prefetch={false} href="/solutions/babinfra" className="hover:text-white transition-colors">BabInfra — Cloud & Infra</Link></li>
            <li><Link prefetch={false} href="/solutions/agdal-lab" className="hover:text-white transition-colors">AGDAL Lab — Préparation & tests</Link></li>
            <li><Link prefetch={false} href="/solutions/agdal-care" className="hover:text-white transition-colors">AGDAL Care — Support</Link></li>
            <li><Link prefetch={false} href="/solutions/agdal-academy" className="hover:text-white transition-colors">AGDAL Academy — Formation</Link></li>
            <li><Link prefetch={false} href="/tarifs" className="hover:text-white transition-colors">Tarifs & engagements</Link></li>
            <li><Link prefetch={false} href="/methode" className="hover:text-white transition-colors">Notre méthode</Link></li>
            <li><Link prefetch={false} href="/expertises" className="hover:text-white transition-colors">Expertises</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F2B544] mb-3">
            Marché & preuves
          </h3>
          <ul className="space-y-2 text-xs">
            <li><Link prefetch={false} href="/marche" className="hover:text-white transition-colors">Marché & opportunité</Link></li>
            <li><Link prefetch={false} href="/feuille-de-route" className="hover:text-white transition-colors">Feuille de route</Link></li>
            <li><Link prefetch={false} href="/dossier" className="hover:text-white transition-colors">Dossier & rapport de projet</Link></li>
            <li><Link prefetch={false} href="/trust-center" className="hover:text-white transition-colors">Trust Center</Link></li>
            <li><Link prefetch={false} href="/presentation" className="text-[#FFD879] hover:underline">Mode jury — Présentation</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F2B544] mb-3">
            Ressources & portail
          </h3>
          <ul className="space-y-2 text-xs">
            <li><Link prefetch={false} href="/etudes-conseils" className="hover:text-white transition-colors">Études & Conseils</Link></li>
            <li><Link prefetch={false} href="/demo" className="hover:text-white transition-colors">Simulateur de résilience</Link></li>
            <li><Link prefetch={false} href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            <li><Link prefetch={false} href="/sources" className="hover:text-white transition-colors">Sources & références</Link></li>
            <li><Link prefetch={false} href="/a-propos" className="hover:text-white transition-colors">À propos</Link></li>
            <li><Link prefetch={false} href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            <li><Link prefetch={false} href="/espace-client/login" className="text-[#FFD879] hover:underline">Espace Client (démo)</Link></li>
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
            {SITE_CONFIG.contact.verified.phone && (
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#F2B544] shrink-0" />
                <a href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`} className="hover:text-white">
                  {SITE_CONFIG.contact.phone}
                </a>
              </li>
            )}
            <li className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-[#F2B544] shrink-0" />
              <a href="https://wa.me/212629149533" target="_blank" rel="noreferrer" className="hover:text-white">WhatsApp : {SITE_CONFIG.contact.phone}</a>
            </li>
            {SITE_CONFIG.contact.verified.email && (
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#F2B544] shrink-0" />
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-white">
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 pt-4 pb-24 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#B9C5E3]/75">
          <p>© {new Date().getFullYear()} AGDAL IT — Projet en pré-création, validation académique — siège envisagé à El Jadida, axe Tanger–Casablanca–El Jadida. Préparation en 2027, lancement envisagé en 2028.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link prefetch={false} href="/mentions-legales" className="hover:text-white">Mentions légales</Link>
            <Link prefetch={false} href="/confidentialite" className="hover:text-white">Politique de confidentialité</Link>
            <Link prefetch={false} href="/conditions" className="hover:text-white">Conditions d&apos;utilisation</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
