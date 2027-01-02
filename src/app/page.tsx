import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { GateArch, GateDivider } from "@/components/ui/GateArch";
import { Reveal, Counter, Magnetic, HeroVideo } from "@/components/sections/Experience";
import { SourceLink } from "@/components/ui/SourceLink";
import { TechBand } from "@/components/sections/TechCarousel";
import { HOME_V2 } from "@/content/home-v2";
import { TRUST_ITEMS } from "@/content/v2";

export const metadata: Metadata = {
  title: "AGDAL IT — La confiance comme infrastructure.",
  description:
    "AGDAL IT, projet en pré-création et validation académique : préparation en 2027 sans vente, création et lancement envisagés en 2028. BabScan gratuit, BabInfra, AGDAL Lab, AGDAL Care et AGDAL Academy. Siège envisagé à El Jadida, axe Tanger–Casablanca–El Jadida.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "AGDAL IT — Votre entreprise a un angle mort. Nous l'éclairons.",
    description:
      "Diagnostic non intrusif de 60 minutes dès 2028, synthèse de 2 pages sous 48 h ouvrées, intégration et suivi documentés.",
    url: "/",
  },
};

const OFFERS = [
  {
    num: "01",
    name: "BabScan",
    role: "Le passage du diagnostic",
    text: "Dès 2028 : 60 minutes d'observation non intrusive. Indice de résilience sur 100 (sauvegardes 20, comptes 20, postes 15, réseau 15, messagerie 15, données 15) et trois actions classées par urgence.",
    price: "Gratuit dès 2028",
    href: "/solutions/babscan",
    cta: "M'inscrire pour le lancement",
  },
  {
    num: "02",
    name: "BabInfra",
    role: "Équiper et intégrer",
    text: "Postes, réseau, serveurs, pare-feu, Cloud : nous fournissons l'équipement des constructeurs, nous l'installons, nous le documentons. Commande ferme, recette signée.",
    price: "6 000 à 40 000 DH HT, sur devis",
    href: "/solutions/babinfra",
    cta: "Voir BabInfra",
  },
  {
    num: "03",
    name: "AGDAL Lab",
    role: "Préparer avant de déployer",
    text: "Chaque équipement est préparé, pré-configuré et testé sur banc isolé avant d'arriver chez vous. Ce qui entre dans votre réseau a déjà fait ses preuves chez nous.",
    price: "Inclus dans les projets BabInfra",
    href: "/solutions/agdal-lab",
    cta: "Voir AGDAL Lab",
  },
  {
    num: "04",
    name: "AGDAL Care",
    role: "Garder le socle à jour",
    text: "Supervision, maintenance et suivi des sauvegardes. Support du lundi au vendredi, 9 h – 18 h, prise en charge visée de 8 h, 4 h ou 2 h ouvrées selon la formule.",
    price: "Dès 1 200 DH HT / mois",
    href: "/solutions/agdal-care",
    cta: "Comparer les formules",
  },
  {
    num: "05",
    name: "AGDAL Academy",
    role: "Transmettre les réflexes",
    text: "Des formats courts pour reconnaître une fraude, réagir vite et alerter le bon interlocuteur. Ateliers inclus dans Care Pro et Premium, sans certification revendiquée.",
    price: "Inclus dans Care Pro et Premium",
    href: "/solutions/agdal-academy",
    cta: "Découvrir Academy",
  },
];

const METHOD = [
  { when: "30 minutes", title: "Écouter", text: "Votre activité, vos contraintes, le périmètre à observer. Aucun prérequis technique." },
  { when: "60 minutes", title: "Diagnostiquer", text: "BabScan observe sans bloquer ni modifier : sauvegardes, comptes, mises à jour, réseau, pratiques." },
  { when: "Sous 48 h ouvrées", title: "Prioriser", text: "Une synthèse de 2 pages, un indice sur 100 et trois actions classées par urgence. Vous décidez ensuite, y compris de ne rien nous confier." },
  { when: "Chaque mois", title: "Garder", text: "BabInfra et AGDAL Lab installent, AGDAL Care maintient, AGDAL Academy transmet. Chaque étape laisse une trace écrite." },
];

const CARE = [
  { name: "Essentiel", scope: "1 à 50 postes maximum", price: "Dès 1 200 DH HT / mois", detail: "1 200 DH jusqu'à 5 postes, +110 DH/poste de 6 à 20, +105 DH/poste de 21 à 50. Prise en charge visée : 8 h ouvrées." },
  { name: "Pro", scope: "Dès 1 poste", price: "Dès 1 800 DH HT / mois", detail: "1 800 DH jusqu'à 5 postes, +140 / +125 / +115 DH par poste selon la tranche. Prise en charge visée : 4 h ouvrées." },
  { name: "Premium", scope: "Disponible à partir de 2029 sous conditions", price: "Dès 2 900 DH HT / mois", detail: "2 900 DH jusqu'à 5 postes, +220 / +190 / +170 DH par poste selon la tranche. Prise en charge visée : 2 h ouvrées." },
];

export default function HomePage() {
  const { stats } = HOME_V2;
  const trustCounts = {
    inPlace: TRUST_ITEMS.filter((i) => i.status === "En place").length,
    inProgress: TRUST_ITEMS.filter((i) => i.status === "En cours").length,
    planned: TRUST_ITEMS.filter((i) => i.status === "Planifié").length,
  };

  return (
    <SiteShell>
      {/* 1 — Le seuil : la porte en vidéo boucle, poster d'abord */}
      <section className="hero-cinema relative overflow-hidden bg-[#020817] pt-28 md:pt-32">
        <div aria-hidden="true" className="hero-media">
          <Image
            src="/assets/real/hero-bab-ayoub-poster.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
          />
          <HeroVideo />
          <div className="hero-veil" />
        </div>
        <div className="hero-content relative z-10 mx-auto w-full max-w-[1240px] px-6 pb-28 pt-6 md:px-10">
          <div className="max-w-[720px]">
            <p className="text-sm font-medium text-[#F2B544]">
              Cybersécurité et Cloud pour les PME marocaines
            </p>
            <h1 className="hero-title mt-6 font-bold tracking-[-0.04em] text-white">
              <span className="hero-line"><span>Votre entreprise a</span></span>
              <span className="hero-line"><span>un angle mort. Nous</span></span>
              <span className="hero-line"><span>l&apos;<span className="hero-gold">éclairons</span>.</span></span>
            </h1>
            <p className="gate-signature hero-signature mt-5">La confiance comme infrastructure.</p>
            <p className="hero-fade mt-5 max-w-[560px] text-base leading-relaxed text-[#D7E0F1] md:text-lg">
              AGDAL IT diagnostique, protège et accompagne les PME marocaines.
              Projet en pré-création, validation académique. Préparation en 2027, lancement envisagé en 2028 : BabScan gratuit de 60 minutes, zéro jargon inutile.
            </p>
            <div className="hero-fade mt-9 flex flex-wrap items-center gap-3">
              <Magnetic><GoldButton href="/contact?solution=BabScan">M&apos;inscrire pour le lancement</GoldButton></Magnetic>
              <OutlineGoldButton href="/contact">Échanger avec l&apos;équipe — entretien 2027</OutlineGoldButton>
            </div>
            <ul className="hero-proofs mt-9" aria-label="Ce qui est écrit, noir sur blanc">
              <li className="hero-proof">BabScan gratuit dès 2028 · 60 minutes</li>
              <li className="hero-proof">Synthèse de 2 pages sous 48 h ouvrées</li>
              <li className="hero-proof">Siège envisagé à El Jadida · axe Tanger–Casablanca–El Jadida</li>
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-[#B9C5E3]">
              Projet en pré-création, validation académique — aucun client revendiqué,
              aucune vente en 2027. Les BabScan commenceront en 2028.
            </p>
          </div>
        </div>
        <a href="#constat" className="hero-scroll" aria-label="Franchir le seuil, voir le constat">
          <span>Franchir le seuil</span>
          <span aria-hidden="true" className="hero-scroll-line" />
        </a>
      </section>

      {/* 2 — Le constat, sourcé une seule fois */}
      <section id="constat" aria-label="Le constat" className="bg-[#030B1E] py-16 md:py-20">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <Reveal><h2 className="display-section max-w-3xl font-bold text-white">
            Les failles des PME sont simples. Elles sont surtout invisibles.
          </h2></Reveal>
          <p className="mt-4 max-w-[68ch] text-[15px] leading-relaxed text-[#B9C5E3]">
            Sauvegardes jamais testées, comptes partagés, mises à jour repoussées :
            ce ne sont pas des attaques de cinéma, ce sont des angles morts du quotidien.
            Voici le terrain, en chiffres sourcés.
          </p>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-[20px] border border-white/10 bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col bg-[#04102A]/95 p-6">
                <dt className="order-2 mt-2 text-sm leading-snug text-[#B9C5E3]">{stat.label}</dt>
                <dd className="order-1 whitespace-nowrap text-3xl font-semibold tracking-[-0.03em] text-white tabular-nums">
                  <Counter value={stat.value} />
                </dd>
                <dd className="order-3 mt-2 text-xs leading-relaxed text-[#B9C5E3]">
                  {stat.note} · <SourceLink id={stat.sourceId} />
                </dd>
              </div>
            ))}
          </dl>
          <Reveal>
            <figure className="mt-12">
              <div className="photo-frame photo-arch aspect-[16/9] md:aspect-[21/9]">
                <Image
                  src="/assets/real/bureau-pme-maroc.webp"
                  alt="Illustration : un dirigeant et un consultant examinent ensemble un ordinateur portable dans un bureau marocain lumineux, sous une arche de zellige bleu nuit"
                  fill
                  sizes="(max-width: 1240px) 100vw, 1160px"
                  className="object-cover"
                />
                <div aria-hidden="true" className="photo-veil" />
              </div>
              <figcaption className="photo-caption mt-3 flex flex-wrap justify-between gap-2">
                <span>Le diagnostic commence par regarder le terrain, ensemble.</span>
                <span>Visuel d&apos;illustration — projet en pré-création.</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <Reveal><GateDivider /></Reveal>

      {/* 3 — Cinq offres, un parcours */}
      <section aria-label="Les cinq offres" className="bg-[#020817] py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="display-section max-w-2xl font-bold text-white">
              Cinq offres, un parcours lisible.
            </h2>
            <Link href="/tarifs" className="editorial-link">Tous les tarifs →</Link>
          </div>
          <div className="editorial-list mt-10">
            {OFFERS.map((offer) => (
              <Reveal as="article" key={offer.name} className="editorial-row">
                <span className="editorial-num">{offer.num}</span>
                <div>
                  <svg viewBox="0 0 48 40" className="offer-arc" fill="none" aria-hidden="true"><path d="M6 38 V20 C6 10 14 4 24 2 C34 4 42 10 42 20 V38" /><path d="M14 38 V21 C14 14 18 9 24 8 C30 9 34 14 34 21 V38" /></svg>
                  <h3 className="mt-2">{offer.name}</h3>
                  <p className="mt-1 text-sm font-medium text-[#F2B544]">{offer.role}</p>
                </div>
                <p>{offer.text}</p>
                <div className="flex flex-col items-start gap-2 lg:items-end">
                  <span className="editorial-price">{offer.price}</span>
                  <Link href={offer.href} className="editorial-link">{offer.cta} →</Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bandeau technologies — défilement continu, texte seul */}
      <section aria-label="Technologies étudiées ou envisagées" className="border-y border-white/[0.06] bg-[#020817] py-10 md:py-12">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-[15px] font-semibold text-white">
              Technologies étudiées ou envisagées
            </h2>
            <p className="text-[11.5px] text-[#B9C5E3]/75">
              Citées à titre indicatif — aucun partenariat ni certification éditeur revendiqués.{" "}
              <Link href="/expertises" className="editorial-link">Voir nos expertises →</Link>
            </p>
          </div>
          <div className="mt-6">
            <TechBand />
          </div>
        </div>
      </section>

      {/* 4 — La méthode en frise */}
      <section aria-label="La méthode" className="bg-[#030B1E] py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <Reveal><h2 className="display-section max-w-3xl font-bold text-white">
            Trois rendez-vous suffisent pour démarrer.
          </h2></Reveal>
          <Reveal><ol className="frieze mt-12">
            {METHOD.map((step) => (
              <li key={step.title} className="frieze-step">
                <p className="frieze-when">{step.when}</p>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol></Reveal>
          <div className="mt-10">
            <OutlineGoldButton href="/methode">Voir la méthode complète</OutlineGoldButton>
          </div>
        </div>
      </section>

      <Reveal><GateDivider /></Reveal>

      {/* 5 — Transparence pré-création */}
      <section aria-label="Transparence" className="bg-[#020817] py-16 md:py-24">
        <div className="mx-auto grid max-w-[1240px] items-start gap-10 px-6 md:px-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="display-section font-bold text-white">
              Nous construisons AGDAL IT en public, sans faux-semblants.
            </h2>
            <p className="mt-5 max-w-[66ch] text-[15px] leading-relaxed text-[#B9C5E3]">
              Projet en pré-création, validation académique, porté par six associés
              du Bachelor CSTC de l&apos;EST Sidi Bennour. Aucune certification ISO 27001,
              aucun partenariat officiel, aucun support 24/24 ne sont revendiqués.
              Notre Trust Center distingue ce qui est en place, en cours et planifié.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <OutlineGoldButton href="/trust-center">Consulter le Trust Center</OutlineGoldButton>
              <OutlineGoldButton href="/a-propos">Rencontrer l&apos;équipe</OutlineGoldButton>
            </div>
          </div>
          <dl className="grid grid-cols-3 gap-3 text-center">
            {[
              { label: "En place", value: trustCounts.inPlace },
              { label: "En cours", value: trustCounts.inProgress },
              { label: "Planifié", value: trustCounts.planned },
            ].map((item) => (
              <div key={item.label} className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <dt className="order-2 mt-1 text-sm text-[#B9C5E3]">{item.label}</dt>
                <dd className="order-1 text-4xl font-semibold tracking-[-0.03em] text-white tabular-nums">{item.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-left text-xs leading-relaxed text-[#B9C5E3]">
            Support du lundi au vendredi, 9 h – 18 h. Les délais de prise en charge
            sont des délais visés, mesurés pendant 3 mois puis écrits dans les contrats.
          </p>
        </div>
      </section>

      {/* 6 — Prix Care en tableau net */}
      <section aria-label="Tarifs AGDAL Care" className="bg-[#030B1E] py-16 md:py-24">
        <div className="mx-auto max-w-[1240px] px-6 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="display-section max-w-2xl font-bold text-white">
              Des prix affichés, des limites écrites.
            </h2>
            <Link href="/tarifs" className="editorial-link">Tous les tarifs et engagements →</Link>
          </div>
          <table className="price-table mt-10">
            <caption className="sr-only">Formules AGDAL Care, prix hors taxes par mois</caption>
            <thead>
              <tr><th scope="col">Formule</th><th scope="col">Périmètre</th><th scope="col">Prix</th><th scope="col">Ce qui est inclus</th></tr>
            </thead>
            <tbody>
              {CARE.map((row) => (
                <tr key={row.name}>
                  <th scope="row">{row.name}</th>
                  <td>{row.scope}</td>
                  <td className="price-value">{row.price}</td>
                  <td>{row.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-5 text-sm text-[#B9C5E3]">
            BabScan est gratuit à partir de 2028. BabInfra : projets de 6 000 à 40 000 DH HT sur devis, AGDAL Lab inclus. Academy : ateliers inclus dans Care Pro et Premium.
          </p>
        </div>
      </section>

      {/* 7 — CTA final : franchir le seuil */}
      <section className="relative overflow-hidden grain-overlay bg-[#020817] py-24 md:py-32">
        <div aria-hidden="true" className="hero-bg pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-[1240px] px-6 md:px-10">
          <figure className="photo-frame photo-arch relative mx-auto aspect-[16/9] max-w-[980px] md:aspect-[21/9]">
            <Image
              src="/assets/real/confiance-partenariat.webp"
              alt="Illustration : poignée de main entre un dirigeant et un consultant devant une baie vitrée ouverte sur une ville côtière marocaine au crépuscule"
              fill
              sizes="(max-width: 1024px) 100vw, 980px"
              className="object-cover"
            />
            <div aria-hidden="true" className="photo-veil" />
          </figure>
          <p className="photo-caption mx-auto mt-3 max-w-[980px] text-right">Visuel d&apos;illustration — aucun client réel n&apos;est représenté.</p>
        </div>
        <div className="relative z-10 mx-auto max-w-[820px] px-6 pt-14 text-center md:px-10">
          <div className="mx-auto w-24 opacity-90"><GateArch /></div>
          <h2 className="display-section mt-8 font-bold text-white">
            Inscrivez-vous pour le lancement, échangeons en 2027.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-[#B9C5E3] md:text-base">
            Les BabScan commenceront en 2028. En 2027, nous invitons les entreprises
            à un entretien pour comprendre leurs besoins, sans vente.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Magnetic><GoldButton href="/contact?solution=BabScan">M&apos;inscrire pour le lancement</GoldButton></Magnetic>
            <OutlineGoldButton href="/contact">Échanger avec l&apos;équipe — entretien 2027</OutlineGoldButton>
          </div>
          <p className="mt-7 text-sm text-[#B9C5E3]">
            <a href="tel:+212629149533" className="editorial-link">+212 6 29 14 95 33</a>
            {" · "}
            <a href="mailto:contact@agdal-it.ma" className="editorial-link">contact@agdal-it.ma</a>
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
