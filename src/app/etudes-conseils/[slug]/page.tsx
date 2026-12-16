import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { Eyebrow, GoldButton } from "@/components/ui/Primitives";
import { ARTICLES_DATA } from "@/content/site";

export function generateStaticParams() {
  return ARTICLES_DATA.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES_DATA.find((a) => a.slug === slug);
  if (!article) return { title: "Article — AGDAL IT" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES_DATA.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <SiteShell>
      <article className="pt-[116px] pb-16 bg-gradient-to-b from-[#021328] to-[#000814]">
        <div className="max-w-[920px] mx-auto px-6 space-y-6">
          <Link
            href="/etudes-conseils"
            className="inline-flex items-center gap-2 text-sm text-[#F2B544] hover:text-[#FFD879]"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour aux Études & Conseils
          </Link>

          <Eyebrow>{article.category}</Eyebrow>

          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#B9C5E3]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#F2B544]" />
              {article.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#F2B544]" />
              Lecture {article.readTime}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {article.tags.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-[#F2B544]/35">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover"
            />
          </div>

          <div className="glass-card p-6 md:p-8 space-y-4">
            {article.body.map((paragraph, i) => (
              <p key={i} className="text-[15.5px] text-[#D7E0F1] leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="glass-card-gold p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-white">
                Besoin d&apos;évaluer votre environnement informatique ?
              </h2>
              <p className="text-xs text-[#B9C5E3] mt-1">
                Planifiez un premier échange avec notre équipe à El Jadida ou à distance.
              </p>
            </div>
            <GoldButton href="/contact">Demander un diagnostic</GoldButton>
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
