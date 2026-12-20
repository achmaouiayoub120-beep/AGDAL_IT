import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Download,
  FileText,
  Lock,
  Map as MapIcon,
  Presentation,
  Route,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";

const ITEMS = [
  {
    href: "/jury/presentation",
    icon: Presentation,
    title: "Mode jury — Présentation",
    description: "Présentation plein écran en 8 slides.",
  },
  {
    href: "/jury/dossier",
    icon: FileText,
    title: "Dossier & Business Plan",
    description: "Lecture guidée du dossier et accès au PDF complet.",
  },
  {
    href: "/jury/feuille-de-route",
    icon: Route,
    title: "Feuille de route 2026–2031",
    description: "Jalons, hypothèses et objectifs chiffrés.",
  },
  {
    href: "/jury/marche",
    icon: BarChart3,
    title: "Marché & opportunité",
    description: "Chiffres clés, TAM/SAM/SOM et zone de lancement.",
  },
  {
    href: "/jury/sources",
    icon: BookOpen,
    title: "Sources & références",
    description: "Références complètes S1 à S16 et drapeaux de vérification.",
  },
];

export default function JuryHomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#020B1D] px-6 py-10 text-white md:px-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_500px_at_15%_0%,rgba(242,181,68,0.12),transparent_60%),radial-gradient(800px_500px_at_90%_20%,rgba(47,128,255,0.12),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-[1080px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <BrandLogo size="sm" />
          <span className="inline-flex items-center gap-2 rounded-full border border-[#F2B544]/35 bg-[#F2B544]/10 px-3 py-1.5 text-xs font-medium text-[#FFD879]">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Espace privé · non indexé
          </span>
        </div>

        <h1 className="mt-10 display-section font-bold text-white">
          Espace de travail <span className="font-serif-editorial font-normal dawn-text">interne.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#B9C5E3]">
          Cet espace regroupe les éléments de travail AGDAL IT : présentation, dossier, feuille de
          route, marché et sources. Il n&apos;est jamais lié depuis les pages publiques.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group card-bento flex items-start gap-4 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F2B544]/40"
              >
                <span className="icon-tile flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl">
                  <Icon className="h-5 w-5 text-[#FFD879]" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-3">
                    <span className="text-[16px] font-semibold text-white group-hover:text-[#FFD879]">
                      {item.title}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#B9C5E3]/50 transition-colors group-hover:text-[#FFD879]"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-1.5 block text-[13px] leading-relaxed text-[#B9C5E3]">
                    {item.description}
                  </span>
                </span>
              </Link>
            );
          })}
          <a
            href="/api/jury/business-plan"
            className="group card-bento flex items-start gap-4 border-[#F2B544]/35 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F2B544]/60"
          >
            <span className="icon-tile flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl">
              <Download className="h-5 w-5 text-[#FFD879]" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[16px] font-semibold text-white group-hover:text-[#FFD879]">
                Business Plan 2026–2027 (PDF)
              </span>
              <span className="mt-1.5 block text-[13px] leading-relaxed text-[#B9C5E3]">
                Document de travail interne, servi uniquement après authentification.
              </span>
            </span>
          </a>
        </div>

        <p className="mt-10 flex items-center gap-2 text-xs text-[#B9C5E3]/60">
          <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
          AGDAL IT · Sidi Bennour, province d&apos;El Jadida
        </p>
      </div>
    </main>
  );
}
