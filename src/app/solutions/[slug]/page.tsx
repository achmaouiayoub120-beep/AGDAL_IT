import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Shield } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import {
  ChecklistItem,
  Eyebrow,
  GoldButton,
  OutlineGoldButton,
} from "@/components/ui/Primitives";
import { SOLUTIONS_DATA } from "@/content/site";

export function generateStaticParams() {
  return SOLUTIONS_DATA.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sol = SOLUTIONS_DATA.find((s) => s.slug === slug);
  if (!sol) return { title: "Solution — AGDAL IT" };
  return {
    title: `${sol.name} — ${sol.subtitle}`,
    description: sol.longDesc,
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = SOLUTIONS_DATA.find((s) => s.slug === slug);
  if (!solution) notFound();

  return (
    <SiteShell>
      <section className="pt-[116px] pb-16 bg-gradient-to-b from-[#021328] to-[#000814]">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 space-y-8">
          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 text-sm text-[#F2B544] hover:text-[#FFD879]"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour aux solutions
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Eyebrow>{solution.subtitle}</Eyebrow>
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                {solution.name}
              </h1>
              <p className="text-base md:text-lg text-[#D7E0F1] leading-relaxed">
                {solution.longDesc}
              </p>
              <ul className="space-y-2.5 pt-2">
                {solution.bullets.map((b) => (
                  <ChecklistItem key={b}>{b}</ChecklistItem>
                ))}
              </ul>
              <div className="flex flex-wrap gap-4 pt-4">
                <GoldButton href={`/contact?solution=${encodeURIComponent(solution.name)}`}>
                  Demander un devis pour {solution.name}
                </GoldButton>
                <OutlineGoldButton href="/espace-client/login">
                  Accéder à l&apos;Espace Client
                </OutlineGoldButton>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="glass-card-gold p-3">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                  <Image
                    src={solution.image}
                    alt={solution.name}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="glass-card p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-[#FFD879] font-semibold">
                <CheckCircle2 className="w-5 h-5" />
                <h2>Livrables & périmètre</h2>
              </div>
              <ul className="space-y-2 text-sm text-[#B9C5E3]">
                {solution.deliverables.map((d) => (
                  <li key={d}>• {d}</li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-[#FFD879] font-semibold">
                <Shield className="w-5 h-5" />
                <h2>Cadre d&apos;intervention</h2>
              </div>
              <p className="text-sm text-[#B9C5E3] leading-relaxed">
                {solution.pricingNote}
              </p>
              <p className="text-xs text-[#B9C5E3]/75">
                Toute intervention technique respecte une autorisation écrite préalable et un périmètre documenté.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
