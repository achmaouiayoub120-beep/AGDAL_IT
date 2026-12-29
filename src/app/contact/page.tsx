import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Building2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { LoopVideo } from "@/components/sections/Experience";
import { SplitText } from "@/components/motion/SplitText";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactMapLoader } from "@/components/sections/ContactMapLoader";
import { CONTACT_CONTENT, SITE_CONFIG } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact & demande de devis",
  description:
    "Contactez AGDAL IT à El Jadida, et à Casablanca dès l'ouverture de la première agence prévue, ou à distance partout au Maroc, pour un diagnostic BabScan, une infrastructure BabInfra ou un accompagnement AGDAL Care.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ solution?: string; formule?: string }>;
}) {
  const { solution, formule } = await searchParams;
  const defaultMessage = formule
    ? `Bonjour, je souhaite un devis pour la formule AGDAL Care ${formule}.`
    : undefined;
  const { hero } = CONTACT_CONTENT;
  const { contact } = SITE_CONFIG;

  return (
    <SiteShell>
      {/* En-tête plein cadre : vidéo contact d'Ayoub en background
         (poster d'abord, chargement différé via LoopVideo), titre et
         carte contact direct par-dessus, voile par thème. */}
      <section
        aria-label="Contact AGDAL IT"
        className="hero-cinema contact-hero relative overflow-hidden bg-[#020817] pt-28 md:pt-32"
      >
        <div aria-hidden="true" className="hero-media">
          <Image
            src="/assets/real/contact-ayoub-poster.jpg"
            alt=""
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
          />
          <LoopVideo src="/assets/real/contact-ayoub.mp4" poster="/assets/real/contact-ayoub-poster.jpg" />
          <div className="hero-veil" />
        </div>
        <div className="hero-content relative z-10 mx-auto w-full max-w-[1240px] px-6 pb-16 pt-6 md:px-10 md:pb-20">
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14">
            <div>
              <p className="inline-flex items-center gap-3 mono-label text-[#F2B544]">
                <span className="h-px w-8 bg-[#F2B544]/70" aria-hidden="true" />
                Contact
              </p>
              <SplitText
                as="h1"
                text="Parlons de votre projet, sans jargon."
                className="hero-title mt-5 font-bold tracking-[-0.04em] text-white"
              />
              <p className="hero-fade mt-5 max-w-[560px] text-base leading-relaxed text-[#D7E0F1] md:text-lg">
                {hero.subtitle}
              </p>
              <div className="hero-fade mt-8 flex flex-wrap items-center gap-3">
                <GoldButton href="#formulaire">Remplir le formulaire</GoldButton>
                <OutlineGoldButton href="/demo">Estimer ma résilience</OutlineGoldButton>
              </div>
              <p className="mt-8 max-w-2xl border-l-2 border-[#F2B544]/60 pl-3.5 text-[13px] font-medium leading-relaxed text-[#D7E0F1]">
                Réponse sous 48 h ouvrées · À distance ou sur site · El Jadida et Casablanca
              </p>
              <p className="mt-4 text-xs leading-relaxed text-[#B9C5E3]">
                Visuel d&apos;illustration — projet en pré-création, aucun client réel représenté.
              </p>
            </div>
          <aside aria-label="Coordonnées directes" className="card-bento contact-direct-card relative p-6 md:p-7">
            <p className="mono-label text-[10px] text-[#F2B544]">Contact direct</p>
            <h2 className="mt-2 text-xl font-semibold text-white">Nous joindre maintenant</h2>
            <div className="mt-5 space-y-2.5">
              <a href="https://wa.me/212629149533" target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-3 rounded-xl border border-[#F2B544]/40 px-4 py-2.5 font-semibold text-white transition-colors hover:border-[#F2B544] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]">
                <MessageCircle className="h-5 w-5 shrink-0 text-[#F2B544]" aria-hidden="true" />
                WhatsApp · {contact.phone}
              </a>
              <a href={`tel:${contact.phone.replace(/\s+/g, "")}`} className="flex min-h-11 items-center gap-3 rounded-xl border border-white/15 px-4 py-2.5 font-medium text-white transition-colors hover:border-[#F2B544]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]">
                <Phone className="h-5 w-5 shrink-0 text-[#F2B544]" aria-hidden="true" />
                {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className="flex min-h-11 items-center gap-3 break-all rounded-xl border border-white/15 px-4 py-2.5 font-medium text-white transition-colors hover:border-[#F2B544]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]">
                <Mail className="h-5 w-5 shrink-0 text-[#F2B544]" aria-hidden="true" />
                {contact.email}
              </a>
            </div>
            <dl className="mt-5 space-y-3 border-t border-white/10 pt-5 text-[13.5px] leading-relaxed text-[#D7E0F1]">
              <div className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B544]" aria-hidden="true" />
                <div><dt className="font-semibold text-white">Horaires</dt><dd>{contact.hours} · réponse sous 48 h ouvrées</dd></div>
              </div>
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B544]" aria-hidden="true" />
                <div><dt className="font-semibold text-white">Implantation envisagée</dt><dd>El Jadida, siège envisagé · Casablanca, première agence prévue</dd></div>
              </div>
            </dl>
            <p className="mt-5 text-xs leading-relaxed text-[#B9C5E3]">Projet en pré-création — validation académique.</p>
          </aside>
          </div>
        </div>
      </section>

      <section className="relative bg-[#020817] py-10 md:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_500px_at_5%_0%,rgba(47,128,255,0.08),transparent_60%)]"
        />
        <div className="relative mx-auto grid max-w-[1240px] gap-5 px-6 md:px-10 xl:grid-cols-12">
          {/* COORDONNÉES */}
          <div className="card-bento flex flex-col p-6 md:p-7 xl:col-span-4">
            <div className="flex items-center gap-3">
              <span className="icon-tile flex h-10 w-10 items-center justify-center rounded-xl">
                <Building2 className="h-4 w-4 text-[#FFD879]" aria-hidden="true" />
              </span>
              <div>
                <p className="mono-label text-[10px] text-[#F2B544]">Coordonnées</p>
                <h2 className="mt-0.5 text-lg font-semibold text-white">Nous joindre</h2>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-[13px] text-[#D7E0F1]">
              <div className="flex items-start gap-3 border-b border-white/10 pb-4">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B544]" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F2B544]">
                    Adresse
                  </p>
                  {contact.addressLines.map((line) => (
                    <p key={line} className="leading-relaxed">
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              {contact.verified.phone && (
                <div className="flex items-start gap-3 border-b border-white/10 pb-4">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B544]" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F2B544]">
                      Téléphone
                    </p>
                    <a
                      href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                      className="font-medium text-white hover:text-[#FFD879]"
                    >
                      {contact.phone}
                    </a>
                    <p className="mt-1">
                      <a href="https://wa.me/212629149533" target="_blank" rel="noreferrer" className="font-medium text-[#FFD879] hover:underline">
                        Écrire sur WhatsApp
                      </a>
                    </p>
                  </div>
                </div>
              )}

              {contact.verified.email && (
                <div className="flex items-start gap-3 border-b border-white/10 pb-4">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B544]" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F2B544]">
                      Email
                    </p>
                    <a
                      href={`mailto:${contact.email}`}
                      className="font-medium text-white transition-colors hover:text-[#FFD879]"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F2B544]" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F2B544]">
                    Horaires
                  </p>
                  <p>{contact.hours}</p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-[#B9C5E3]/65">
                    Les délais de réponse et les SLA s&apos;appliquent sur ces heures ouvrées.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <p className="mono-label text-[10px] text-[#FFD879]">Et ensuite ?</p>
              <ol className="mt-3 space-y-3 text-[12.5px] leading-relaxed text-[#B9C5E3]">
                <li className="flex gap-2.5">
                  <span className="font-mono text-[10px] text-[#FFD879]">01</span>
                  Nous vous répondons sous 48 h ouvrées pour préciser votre besoin.
                </li>
                <li className="flex gap-2.5">
                  <span className="font-mono text-[10px] text-[#FFD879]">02</span>
                  Échange de cadrage de 30 minutes, à distance ou sur site.
                </li>
                <li className="flex gap-2.5">
                  <span className="font-mono text-[10px] text-[#FFD879]">03</span>
                  Scan gratuit de 60 minutes ou devis clair selon votre demande.
                </li>
              </ol>
            </div>
          </div>

          {/* FORMULAIRE */}
          <div
            id="formulaire"
            className="card-bento scroll-mt-28 border-[#F2B544]/35 p-6 md:p-7 xl:col-span-5"
          >
            <div className="flex items-center gap-3">
              <span className="icon-tile flex h-10 w-10 items-center justify-center rounded-xl">
                <Send className="h-4 w-4 text-[#FFD879]" aria-hidden="true" />
              </span>
              <div>
                <p className="mono-label text-[10px] text-[#F2B544]">Demande de devis</p>
                <h2 className="mt-0.5 text-lg font-semibold text-white">Décrivez votre besoin</h2>
              </div>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-[#B9C5E3]">
              Plus votre message est précis, plus notre réponse sera utile. Aucun engagement avant le
              diagnostic.
            </p>
            <div className="mt-5">
              <ContactForm defaultSolution={solution} defaultMessage={defaultMessage} />
            </div>
          </div>

          {/* LOCALISATION */}
          <div className="card-bento flex flex-col p-6 md:p-7 xl:col-span-3">
            <div className="flex items-center gap-3">
              <span className="icon-tile flex h-10 w-10 items-center justify-center rounded-xl">
                <MapPin className="h-4 w-4 text-[#FFD879]" aria-hidden="true" />
              </span>
              <div>
                <p className="mono-label text-[10px] text-[#F2B544]">Localisation</p>
                <h2 className="mt-0.5 text-lg font-semibold text-white">Zone d&apos;intervention</h2>
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
              <ContactMapLoader />
            </div>
            <Link
              href={contact.coordinates.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-gold-outline mt-3 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-white hover:text-[#FFD879]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#F2B544]" aria-hidden="true" />
              Ouvrir dans Google Maps
              <ArrowRight className="h-3.5 w-3.5 text-[#F2B544]" aria-hidden="true" />
            </Link>

            <div className="mt-6 space-y-2 border-t border-white/10 pt-5 text-[12.5px] leading-relaxed text-[#B9C5E3]">
              <p>
                <span className="font-medium text-white">Sur site :</span> El Jadida (siège envisagé) ; Casablanca, première agence prévue.
              </p>
              <p>
                <span className="font-medium text-white">À distance :</span> partout au Maroc pour le
                diagnostic et le suivi.
              </p>
            </div>

            <div className="mt-auto pt-6">
              <Link
                href="/trust-center"
                className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.02] p-3.5 text-[11.5px] leading-relaxed text-[#B9C5E3] transition-colors hover:border-[#F2B544]/35 hover:text-white"
              >
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFD879]" aria-hidden="true" />
                <span>
                  Vos données servent uniquement à vous répondre. Voir le{" "}
                  <span className="font-medium text-[#FFD879]">Trust Center</span>.
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative overflow-hidden grain-overlay border-t border-white/[0.06] bg-[#020817] py-20 md:py-24">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 opacity-50" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[28rem] left-1/2 h-[44rem] w-[130vw] -translate-x-1/2 rounded-[100%] border-t border-[#FFD879]/20 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,154,60,0.28),transparent_58%)]"
        />
        <div className="relative z-10 mx-auto flex max-w-[1000px] flex-col items-center gap-6 px-6 text-center md:px-10">
          <p className="mono-label inline-flex items-center gap-2 text-[#F2B544]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Ou commencez simplement par un Scan
          </p>
          <h2 className="display-section font-bold text-white">
            60 minutes pour voir <span className="font-serif-editorial font-normal dawn-text">clair.</span>
          </h2>
          <p className="max-w-xl text-[14.5px] leading-relaxed text-[#B9C5E3]">
            Le diagnostic BabScan est gratuit, non intrusif et sans engagement. Vous repartez avec un
            indice de résilience et trois priorités concrètes.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <GoldButton href="/contact?solution=BabScan">Réserver mon Scan gratuit</GoldButton>
            <OutlineGoldButton href="/solutions">Voir les solutions</OutlineGoldButton>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
