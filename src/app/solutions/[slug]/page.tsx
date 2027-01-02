import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  FileText,
  Info,
  ShieldCheck,
} from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { MotionReveal } from "@/components/sections/MotionReveal";
import { LoopVideo } from "@/components/sections/Experience";
import { SplitText } from "@/components/motion/SplitText";
import { ACADEMY_OFFER, CARE_TIERS, INFRA_PACKS } from "@/content/v2";
import {
  SOLUTION_ICONS,
  SOLUTIONS_V2,
  getSolutionV2,
  type SolutionV2Slug,
} from "@/content/solutions-v2";

export function generateStaticParams() {
  return SOLUTIONS_V2.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolutionV2(slug);
  if (!solution) return { title: "Solution" };
  return {
    title: `${solution.name} — ${solution.kicker}`,
    description: solution.summary,
    alternates: { canonical: `/solutions/${solution.slug}` },
    openGraph: {
      title: `${solution.name} — ${solution.headline}`,
      description: solution.summary,
      url: `/solutions/${solution.slug}`,
    },
  };
}

const TRUST_LINE: Record<SolutionV2Slug, string> = {
  babscan: "Gratuit dès 2028 · Synthèse de 2 pages sous 48 h ouvrées",
  babinfra: "6 000 à 40 000 DH HT sur devis · Acompte 50 % · Lab inclus",
  "agdal-lab": "Préparation et tests inclus dans le devis BabInfra · Contrôle qualité documenté",
  "agdal-care": "Support du lundi au vendredi, 9 h – 18 h · Engagement 12 mois, préavis 2 mois",
  "agdal-academy": "Ateliers inclus dans Care Pro et Premium · Sans certification",
};

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolutionV2(slug);
  if (!solution) notFound();

  const Icon = SOLUTION_ICONS[solution.slug];
  const otherSolutions = SOLUTIONS_V2.filter((item) => item.slug !== solution.slug);
  const contactHref = `/contact?solution=${encodeURIComponent(solution.contactSolution)}`;

  return (
    <SiteShell>
      {solution.videoBackground ? (
        /* En-tête plein cadre : vidéo du service en background (poster
           d'abord, chargement idle), titre et CTA par-dessus, voile par
           thème. Activer via videoBackground dans solutions-v2.ts. */
        <section
          aria-label={`Présentation ${solution.name}`}
          className={`hero-cinema service-hero service-hero--${solution.slug} relative overflow-hidden bg-[#020817] pt-28 md:pt-32`}
        >
          <div aria-hidden="true" className="hero-media">
            <Image
              src={solution.videoPoster}
              alt=""
              fill
              preload
              fetchPriority="high"
              sizes="100vw"
            />
            <LoopVideo src={solution.video} poster={solution.videoPoster} />
            <div className="hero-veil" />
          </div>
          <div className="hero-content relative z-10 mx-auto w-full max-w-[1240px] px-6 pb-24 pt-6 md:px-10">
            <div className="max-w-[720px]">
              <p className="inline-flex items-center gap-3 mono-label text-[#F2B544]">
                <span className="h-px w-8 bg-[#F2B544]/70" aria-hidden="true" />
                {solution.code} · {solution.name} — {solution.kicker}
              </p>
              <SplitText
                as="h1"
                text={solution.headline}
                highlightWords={solution.highlightWords}
                className="hero-title mt-6 font-bold tracking-[-0.04em] text-white"
              />
              <p className="hero-fade mt-5 max-w-[560px] text-base leading-relaxed text-[#D7E0F1] md:text-lg">
                {solution.summary}
              </p>
              <div className="hero-fade mt-9 flex flex-wrap items-center gap-3">
                <GoldButton href={contactHref}>{solution.ctaLabel}</GoldButton>
                <OutlineGoldButton href="/solutions">Toutes les solutions</OutlineGoldButton>
              </div>
              <ul className="hero-proofs mt-9" aria-label="Ce qui est écrit, noir sur blanc">
                {solution.bullets.map((bullet) => (
                  <li key={bullet} className="hero-proof">{bullet}</li>
                ))}
              </ul>
              <p className="mt-5 max-w-[560px] text-sm leading-relaxed text-[#B9C5E3]">
                {solution.priceNote}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#B9C5E3]/75">
                Visuel d&apos;illustration — projet en pré-création, aucun client réel représenté.
              </p>
            </div>
          </div>
        </section>
      ) : (
        <>
          <PageHero
            eyebrow={`${solution.code} · ${solution.name} — ${solution.kicker}`}
            title={solution.headline}
            highlightWords={solution.highlightWords}
            description={solution.summary}
            meta={solution.priceNote}
          >
            <GoldButton href={contactHref}>{solution.ctaLabel}</GoldButton>
            <OutlineGoldButton href="/solutions">Toutes les solutions</OutlineGoldButton>
          </PageHero>

          {/* Vidéo boucle du service — poster d'abord, légende honnête */}
          <section aria-label={`Présentation visuelle ${solution.name}`} className="relative bg-[#020817] pt-4 md:pt-6">
            <div className="mx-auto max-w-[1240px] px-6 md:px-10">
              <figure>
                <div className="photo-frame photo-arch hero-media-frame aspect-[16/10] md:aspect-[21/9]">
                  <Image
                    src={solution.videoPoster}
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 1240px) 100vw, 1160px"
                    className="object-cover"
                  />
                  <LoopVideo src={solution.video} poster={solution.videoPoster} />
                  <div aria-hidden="true" className="photo-veil" />
                </div>
                <figcaption className="photo-caption mt-3 flex flex-wrap justify-between gap-2">
                  <span>{solution.name} en images — le geste, avant les mots.</span>
                  <span>Visuel d&apos;illustration — projet en pré-création, aucun client réel représenté.</span>
                </figcaption>
              </figure>
            </div>
          </section>
        </>
      )}

      {/* REPÈRES CLÉS */}
      <section aria-label="Repères clés" className="relative z-20 mt-10 md:mt-12">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.08] shadow-[0_26px_70px_rgba(0,4,16,0.55)] lg:grid-cols-4">
            <div className="bg-[#04102A]/95 p-5 md:p-6">
              <span className="mono-label text-[9.5px] text-[#F2B544]/80">Tarif</span>
              <p className="mt-2 text-[17px] font-semibold leading-tight tracking-[-0.02em] text-white md:text-xl">
                {solution.price}
              </p>
            </div>
            <div className="bg-[#04102A]/95 p-5 md:p-6">
              <span className="mono-label text-[9.5px] text-[#F2B544]/80">Nature</span>
              <p className="mt-2 text-[15px] font-semibold leading-snug text-white md:text-[17px]">
                {solution.tagline}
              </p>
            </div>
            <div className="bg-[#04102A]/95 p-5 md:p-6">
              <span className="mono-label text-[9.5px] text-[#F2B544]/80">Livrables</span>
              <p className="mt-2 text-[15px] font-semibold leading-snug text-white md:text-[17px]">
                {solution.deliverables.length} éléments documentés
              </p>
            </div>
            <div className="bg-[#04102A]/95 p-5 md:p-6">
              <span className="mono-label text-[9.5px] text-[#F2B544]/80">Zone</span>
              <p className="mt-2 text-[15px] font-semibold leading-snug text-white md:text-[17px]">
                Axe Tanger–Casablanca–El Jadida
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENU PRINCIPAL */}
      <section className="relative bg-[#020817] py-16 md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_500px_at_5%_10%,rgba(47,128,255,0.08),transparent_60%)]"
        />
        <div className="relative mx-auto grid max-w-[1240px] gap-10 px-6 md:px-10 lg:grid-cols-[1.22fr_0.78fr] lg:gap-12">
          <div className="min-w-0">
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#B9C5E3] transition-colors hover:text-[#FFD879]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Retour aux solutions
            </Link>

            <div className="mt-8">
              <p className="mono-label text-[#F2B544]">Le périmètre</p>
              <SplitText
                as="h2"
                text="Ce qui est inclus."
                highlightWords={["inclus."]}
                className="mt-3 display-section font-bold text-white"
              />
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#B9C5E3]">
                {solution.summary}
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {solution.includes.map((item, index) => (
                <MotionReveal key={item.title} delay={index * 0.04} className="h-full">
                  <article className="card-bento h-full p-5 md:p-6">
                    <span className="mono-label text-[10px] text-[#F2B544]/75">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 text-[16px] font-semibold text-white">{item.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#B9C5E3]">{item.text}</p>
                  </article>
                </MotionReveal>
              ))}
            </div>

            {/* DÉCLINAISONS PAR OFFRE */}
            {solution.slug === "agdal-care" && (
              <div id="formules" className="mt-16 scroll-mt-28">
                <p className="mono-label text-[#F2B544]">Les formules</p>
                <SplitText
                  as="h2"
                  text="Trois niveaux de suivi."
                  highlightWords={["suivi."]}
                  className="mt-3 display-section font-bold text-white"
                />
                <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-[#B9C5E3]">
                  Prix en DH HT par mois selon le nombre de postes (formule sous chaque prix). Support du lundi au vendredi, 9 h – 18 h. Délais de prise en charge visés, mesurés pendant 3 mois puis écrits dans les contrats. Engagement de 12 mois, préavis de 2 mois.
                </p>
                <div className="mt-8 grid gap-4 md:grid-cols-3">
                  {CARE_TIERS.map((tier) => (
                    <article
                      key={tier.name}
                      className={`card-bento relative flex h-full flex-col p-6 ${
                        tier.highlight ? "border-[#F2B544]/60" : ""
                      }`}
                    >
                      {tier.highlight && (
                        <span className="absolute -top-3 left-6 rounded-full bg-[#F2B544] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#021328]">
                          Formule intermédiaire
                        </span>
                      )}
                      {tier.badge && (
                        <span className="absolute -top-3 left-6 rounded-full bg-[#F2B544] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#021328]">
                          {tier.badge}
                        </span>
                      )}
                      <h3 className="text-lg font-semibold text-white">{tier.name}</h3>
                      <p className="mt-1 text-xs text-[#B9C5E3]">{tier.summary}</p>
                      <p className="mt-5 text-3xl font-bold tracking-[-0.03em] text-white tabular-nums">
                        {tier.price}{" "}
                        <span className="text-[11px] font-medium tracking-normal text-[#B9C5E3]">
                          {tier.period}
                        </span>
                      </p>
                      <p className="mt-2 text-[11.5px] leading-relaxed text-[#B9C5E3]">{tier.formula}</p>
                      <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
                        <span className="rounded-full border border-white/12 px-2.5 py-1 text-white/90">
                          {tier.posts}
                        </span>
                        <span className="rounded-full border border-[#F2B544]/40 bg-[#F2B544]/10 px-2.5 py-1 text-[#FFD879]">
                          {tier.sla}
                        </span>
                      </div>
                      <ul className="mt-5 flex-1 space-y-2 text-[12.5px] leading-relaxed text-white/90">
                        {tier.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FFD879]" aria-hidden="true" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      {tier.badge ? (
                        <p className="mt-6 rounded-full border border-white/15 px-4 py-2.5 text-center text-[13px] text-[#B9C5E3]">
                          {tier.badge}
                        </p>
                      ) : (
                        <Link
                          href={`${contactHref}&formule=${encodeURIComponent(tier.name)}`}
                          className="btn-gold-outline mt-6 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:text-[#FFD879]"
                        >
                          M&apos;inscrire pour le lancement <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </article>
                  ))}
                </div>
              </div>
            )}

            {solution.slug === "babinfra" && (
              <div id="packs" className="mt-16 scroll-mt-28">
                <p className="mono-label text-[#F2B544]">Les packs</p>
                <SplitText
                  as="h2"
                  text="Du poste isolé au socle complet."
                  highlightWords={["complet."]}
                  className="mt-3 display-section font-bold text-white"
                />
                <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-[#B9C5E3]">
                  Sour : 1 à 5 postes. Borj : 6 à 19 postes. Qasr : 20 postes et plus. Projets de 6 000 à 40 000 DH HT sur devis après diagnostic, acompte de 50 %, AGDAL Lab inclus. Le devis sépare le matériel, la prestation d&apos;intégration et les éventuelles licences.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {INFRA_PACKS.map((pack) => (
                    <article key={pack.name} className="card-bento flex h-full flex-col p-6">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-lg font-semibold text-white">{pack.name}</h3>
                        <span className="mono-label text-[10px] text-[#F2B544]">{pack.fit}</span>
                      </div>
                      <p className="mt-1.5 text-[13px] font-medium text-[#FFD879]">{pack.tagline}</p>
                      <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-[#B9C5E3]">
                        {pack.description}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {solution.slug === "agdal-academy" && (
              <div id="formats" className="mt-16 scroll-mt-28">
                <p className="mono-label text-[#F2B544]">{ACADEMY_OFFER.launch}</p>
                <SplitText
                  as="h2"
                  text="Quatre formats concrets."
                  highlightWords={["concrets."]}
                  className="mt-3 display-section font-bold text-white"
                />
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {ACADEMY_OFFER.formats.map((format) => (
                    <article key={format.name} className="card-bento flex h-full flex-col p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-[16px] font-semibold text-white">{format.name}</h3>
                        <span className="mono-label text-[10px] text-[#F2B544]">{format.duration}</span>
                      </div>
                      <p className="mt-1.5 text-xs text-[#B9C5E3]/75">{format.audience}</p>
                      <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-[#B9C5E3]">
                        {format.description}
                      </p>
                    </article>
                  ))}
                </div>
                <p className="mt-4 text-xs leading-relaxed text-[#B9C5E3]/70">
                  {ACADEMY_OFFER.note}
                </p>
              </div>
            )}

            {/* ÉTAPES */}
            <div className="mt-16">
              <p className="mono-label text-[#F2B544]">Le déroulé</p>
              <SplitText
                as="h2"
                text="Comment ça se passe."
                highlightWords={["passe."]}
                className="mt-3 display-section font-bold text-white"
              />
              <ol className="relative mt-9 ml-3 border-l border-white/10">
                {solution.steps.map((step) => (
                  <li key={step.number} className="relative pb-8 pl-7 last:pb-0">
                    <span className="absolute -left-[15px] top-0 flex h-[29px] w-[29px] items-center justify-center rounded-full border border-[#F2B544]/45 bg-[#04102A] font-mono text-[10px] text-[#FFD879]">
                      {step.number}
                    </span>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h3 className="text-base font-semibold text-white">{step.title}</h3>
                      <span className="inline-flex items-center gap-1.5 mono-label text-[10px] text-[#B9C5E3]/60">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {step.duration}
                      </span>
                    </div>
                    <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-[#B9C5E3]">
                      {step.text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            {/* LIVRABLES */}
            <div className="mt-14 rounded-[26px] border border-white/10 bg-[#04102A]/70 p-6 md:p-8">
              <div className="flex items-center gap-3">
                <span className="icon-tile flex h-10 w-10 items-center justify-center rounded-xl">
                  <FileText className="h-5 w-5 text-[#FFD879]" aria-hidden="true" />
                </span>
                <div>
                  <p className="mono-label text-[10px] text-[#F2B544]">Traçabilité</p>
                  <h2 className="mt-1 text-lg font-semibold text-white">Livrables & preuves</h2>
                </div>
              </div>
              <ul className="mt-5 space-y-3">
                {solution.deliverables.map((deliverable) => (
                  <li key={deliverable} className="flex items-start gap-3 text-[13.5px] leading-relaxed text-[#D7E0F1]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD879]" aria-hidden="true" />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CADRE */}
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#F2B544]/25 bg-[#F2B544]/[0.05] p-5">
              <Info className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#FFD879]" aria-hidden="true" />
              <p className="text-[13px] leading-relaxed text-[#D7E0F1]">{solution.scopeNote}</p>
            </div>
          </div>

          {/* COLONNE LATÉRALE */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-[28px] border border-[#F2B544]/35 card-navy-gradient shadow-[0_24px_70px_rgba(0,4,16,0.55)]">
              <div className="photo-frame relative h-52">
                <Image
                  src={solution.image}
                  alt={solution.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 photo-veil"
                />
                <span className="icon-tile absolute bottom-4 left-6 flex h-11 w-11 items-center justify-center rounded-2xl">
                  <Icon className="h-5 w-5 text-[#FFD879]" aria-hidden="true" />
                </span>
              </div>
              <div className="p-6">
                <p className="mono-label text-[10px] text-[#F2B544]">{solution.kicker}</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-white">
                  {solution.name}
                </h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#B9C5E3]">{solution.tagline}</p>

                <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-lg font-semibold text-white">{solution.price}</p>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#B9C5E3]/75">
                    {solution.priceNote}
                  </p>
                </div>

                <Link
                  href={contactHref}
                  className="btn-gold mt-5 inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-sm"
                >
                  {solution.ctaLabel} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="mt-3 text-center text-[11px] leading-relaxed text-[#B9C5E3]/65">
                  {TRUST_LINE[solution.slug]}
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-[24px] border border-white/10 bg-[#04102A]/60 p-5">
              <p className="mono-label text-[10px] text-[#B9C5E3]/60">Les autres briques</p>
              <div className="mt-3 space-y-1">
                {otherSolutions.map((item) => {
                  const OtherIcon = SOLUTION_ICONS[item.slug];
                  return (
                    <Link
                      key={item.slug}
                      href={`/solutions/${item.slug}`}
                      className="group flex items-center gap-3 rounded-xl px-2.5 py-2.5 transition-colors hover:bg-white/[0.05]"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#FFD879]">
                        <OtherIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13px] font-medium text-white group-hover:text-[#FFD879]">
                          {item.name}
                        </span>
                        <span className="block truncate text-[11px] text-[#B9C5E3]/70">
                          {item.kicker}
                        </span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#B9C5E3]/50 transition-colors group-hover:text-[#FFD879]" aria-hidden="true" />
                    </Link>
                  );
                })}
              </div>
            </div>

            <Link
              href="/trust-center"
              className="mt-5 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-[12px] leading-relaxed text-[#B9C5E3] transition-colors hover:border-[#F2B544]/35 hover:text-white"
            >
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD879]" aria-hidden="true" />
              <span>
                Ce que nous documentons — et ce que nous ne revendiquons pas — est public dans le{" "}
                <span className="font-medium text-[#FFD879]">Trust Center</span>.
              </span>
            </Link>
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}
