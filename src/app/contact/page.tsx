import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  Building2,
  Clock,
  Github,
  Handshake,
  Headphones,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Youtube,
  Zap,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { Eyebrow, ZelligeCorner } from "@/components/ui/Primitives";
import { ContactForm } from "@/components/sections/ContactForm";
import { ContactMapLoader } from "@/components/sections/ContactMapLoader";
import { TaglineReveal } from "@/components/sections/MotionReveal";
import { CONTACT_CONTENT, SITE_CONFIG } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact & Demande de devis — AGDAL IT",
  description:
    "Contactez AGDAL IT à El Jadida et partout au Maroc pour un diagnostic BabScan, une infrastructure BabInfra ou un accompagnement AGDAL Care.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ solution?: string }>;
}) {
  const { solution } = await searchParams;
  const { hero, bottomBanner } = CONTACT_CONTENT;
  const { contact, social } = SITE_CONFIG;

  return (
    <SiteShell>
      {/* HERO (ref-06 0-400px) */}
      <section className="relative overflow-hidden pt-[86px] pb-4 bg-[#021328] min-h-[320px] flex items-center">
        <div className="absolute inset-0">
          <Image
            src="/assets/bg-kasbah-dusk.jpg"
            alt="El Jadida Maroc au crépuscule"
            fill
            priority
            className="object-cover object-right brightness-110 contrast-105"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #021328 0%, #021328 34%, rgba(2,19,40,0.45) 54%, rgba(2,19,40,0) 78%)",
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#000814] to-transparent" />
        </div>

        <ZelligeCorner position="top-left" className="opacity-55" />

        <div className="relative z-20 max-w-[1440px] mx-auto w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
          <div className="lg:col-span-6 space-y-4">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
            <h1 className="text-4xl md:text-[50px] font-bold text-white leading-[1.06] tracking-[-0.02em]">
              {hero.titleBefore}
              <span className="gold-text">{hero.titleHighlight}</span>
            </h1>
            <p className="text-[15px] text-[#D7E0F1]/90 max-w-lg leading-relaxed">
              {hero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2 text-[12.5px] text-[#D7E0F1]">
              <span className="inline-flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#F2B544]" />
                {hero.reassurances[0]}
              </span>
              <span className="text-white/25">|</span>
              <span className="inline-flex items-center gap-2">
                <Handshake className="w-4 h-4 text-[#F2B544]" />
                {hero.reassurances[1]}
              </span>
              <span className="text-white/25">|</span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#F2B544]" />
                {hero.reassurances[2]}
              </span>
            </div>
          </div>

          {/* Location Pin Shield + Handwritten Slogan */}
          <div className="lg:col-span-6 flex items-center justify-center lg:justify-between gap-4">
            <div className="relative w-32 h-40 md:w-40 md:h-48 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-[#168BFF]/30 blur-2xl" />
              <svg viewBox="0 0 120 150" className="w-full h-full drop-shadow-[0_0_24px_rgba(22,139,255,0.65)]">
                <path
                  d="M60 10 C32 10 12 32 12 60 C12 98 60 142 60 142 C60 142 108 98 108 60 C108 32 88 10 60 10 Z"
                  fill="rgba(7,22,48,0.75)"
                  stroke="#5BB8FF"
                  strokeWidth="2.5"
                />
              </svg>
              <div className="absolute top-6 w-16 h-20">
                <Image
                  src="/assets/shield-official.png"
                  alt="AGDAL IT El Jadida"
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            <p className="hidden sm:block font-script text-2xl md:text-[26px] text-white/95 max-w-[230px] leading-snug -rotate-2">
              {hero.scriptBefore}
              <span className="text-[#FFD879]">{hero.scriptHighlight}</span>
            </p>
          </div>
        </div>
      </section>

      {/* 3 MAIN CARDS (ref-06 400-795px) */}
      <section className="py-4 bg-[#000814]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Card 1: Nos coordonnées */}
          <div className="lg:col-span-3 glass-card p-5 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 text-lg font-bold text-white">
                <Building2 className="w-5 h-5 text-[#F2B544]" />
                <h2>Nos coordonnées</h2>
              </div>

              <div className="space-y-3.5 text-[13px] text-[#D7E0F1]">
                <div className="flex items-start gap-3 pb-3 border-b border-white/10">
                  <MapPin className="w-4 h-4 text-[#F2B544] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-[#F2B544] font-semibold">Adresse</div>
                    {contact.addressLines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3 pb-3 border-b border-white/10">
                  <Phone className="w-4 h-4 text-[#F2B544] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-[#F2B544] font-semibold">Téléphone</div>
                    <a
                      href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                      className="text-white font-medium hover:text-[#FFD879]"
                    >
                      {contact.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pb-3 border-b border-white/10">
                  <Mail className="w-4 h-4 text-[#F2B544] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-[#F2B544] font-semibold">Email</div>
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-white font-medium hover:text-[#FFD879]"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#F2B544] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-[#F2B544] font-semibold">Horaires</div>
                    <div>{contact.hours}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2 border-t border-white/10">
              <Link
                href={social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full border border-[#F2B544]/55 flex items-center justify-center text-[#F2B544] hover:bg-[#F2B544]/15"
              >
                <Linkedin className="w-4 h-4" />
              </Link>
              <Link
                href={social.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-8 h-8 rounded-full border border-[#F2B544]/55 flex items-center justify-center text-[#F2B544] hover:bg-[#F2B544]/15"
              >
                <Github className="w-4 h-4" />
              </Link>
              <Link
                href={social.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-8 h-8 rounded-full border border-[#F2B544]/55 flex items-center justify-center text-[#F2B544] hover:bg-[#F2B544]/15"
              >
                <Youtube className="w-4 h-4" />
              </Link>
              <Link
                href={social.x}
                target="_blank"
                rel="noreferrer"
                aria-label="X"
                className="w-8 h-8 rounded-full border border-[#F2B544]/55 flex items-center justify-center text-[#F2B544] hover:bg-[#F2B544]/15 text-xs font-bold"
              >
                𝕏
              </Link>
            </div>
          </div>

          {/* Card 2: Demande de devis */}
          <div className="lg:col-span-5 glass-card p-5 space-y-3 border-[#F2B544]/35">
            <div className="flex items-center gap-2.5 text-lg font-bold text-white">
              <Send className="w-5 h-5 text-[#F2B544]" />
              <h2>Demande de devis</h2>
            </div>
            <p className="text-[12.5px] text-[#B9C5E3]">
              Remplissez le formulaire ci-dessous et nous vous répondrons rapidement.
            </p>
            <ContactForm defaultSolution={solution} />
          </div>

          {/* Card 3: Notre localisation */}
          <div className="lg:col-span-4 glass-card p-5 flex flex-col justify-between space-y-3">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-lg font-bold text-white">
                <MapPin className="w-5 h-5 text-[#F2B544]" />
                <h2>Notre localisation</h2>
              </div>

              <ContactMapLoader />

              <div className="flex justify-center">
                <Link
                  href={contact.coordinates.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#F2B544]/60 bg-[#081528] text-xs font-medium text-white hover:border-[#FFD879] hover:text-[#FFD879] transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#F2B544]" />
                  <span>Voir sur Google Maps</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#F2B544]" />
                </Link>
              </div>
            </div>

            <div className="relative h-24 rounded-xl overflow-hidden border border-white/10">
              <Image
                src="/assets/building-night.jpg"
                alt="Siège AGDAL IT El Jadida"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM BANNER (ref-06 818-905px) */}
      <section className="relative overflow-hidden py-3.5 bg-[#020B1C] border-t border-[#D6A849]/30">
        {/* Glowing blue Earth horizon matching ref-06 bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-24 w-[480px] h-[150px] rounded-[50%] bg-[radial-gradient(ellipse_at_top,rgba(47,128,255,0.45)_0%,rgba(22,139,255,0.16)_52%,transparent_75%)] border-t border-[#5BB8FF]/45 blur-[1px]"
        />
        <ZelligeCorner position="bottom-right" className="opacity-55" />
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between gap-5 relative z-10">
          <div className="flex items-center gap-3.5">
            <Headphones className="w-8 h-8 text-[#F2B544] shrink-0" />
            <div>
              <h2 className="text-base font-bold text-white">{bottomBanner.title}</h2>
              <p className="text-xs text-[#B9C5E3]">{bottomBanner.subtitle}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`tel:${contact.phone.replace(/\s+/g, "")}`}
              className="btn-gold px-4 py-2 text-xs inline-flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{contact.phone}</span>
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="btn-gold px-4 py-2 text-xs inline-flex items-center gap-2"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{contact.email}</span>
            </a>
          </div>

          <TaglineReveal
            text={bottomBanner.script}
            highlightWords={["plus", "sûre"]}
            className="text-xl md:text-2xl text-white/95"
          />
        </div>
      </section>
    </SiteShell>
  );
}
