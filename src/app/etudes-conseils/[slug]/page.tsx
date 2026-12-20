import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, Tag } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { ARTICLES_DATA } from "@/content/site";

export function generateStaticParams() {
  return ARTICLES_DATA.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES_DATA.find((item) => item.slug === slug);
  if (!article) return { title: "Article" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/etudes-conseils/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `/etudes-conseils/${article.slug}`,
      type: "article",
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = ARTICLES_DATA.find((item) => item.slug === slug);
  if (!article) notFound();

  const related = ARTICLES_DATA.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <SiteShell>
      <PageHero
        eyebrow={article.category}
        title={article.title}
        highlightWords={article.title.split(" ").slice(-1)}
        description={article.excerpt}
        meta={`Publié le ${article.date} · Lecture ${article.readTime}`}
      >
        <OutlineGoldButton href="/etudes-conseils">Tous les articles</OutlineGoldButton>
      </PageHero>

      <article className="relative bg-[#020817] py-14 md:py-20">
        <div className="mx-auto max-w-[920px] px-6">
          <Link
            href="/etudes-conseils"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#B9C5E3] transition-colors hover:text-[#FFD879]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Retour aux Études &amp; Conseils
          </Link>

          <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-[26px] border border-white/10 shadow-[0_24px_70px_rgba(0,4,16,0.55)]">
            <Image
              src={article.image}
              alt={article.title}
              fill
              priority
              sizes="(max-width: 920px) 100vw, 920px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020817]/70 via-transparent to-transparent" />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#B9C5E3]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#F2B544]" aria-hidden="true" />
              {article.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#F2B544]" aria-hidden="true" />
              Lecture {article.readTime}
            </span>
            <span className="inline-flex flex-wrap items-center gap-1.5">
              <Tag className="h-3.5 w-3.5 text-[#F2B544]" aria-hidden="true" />
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px]"
                >
                  {tag}
                </span>
              ))}
            </span>
          </div>

          <div className="card-bento mt-8 space-y-5 p-6 md:p-9">
            {article.body.map((paragraph, index) => (
              <p key={index} className="text-[15px] leading-[1.85] text-[#D7E0F1] md:text-[15.5px]">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-[24px] border border-[#F2B544]/35 bg-[linear-gradient(150deg,rgba(14,33,64,0.8),rgba(5,15,34,0.95))] p-6">
              <p className="mono-label text-[10px] text-[#F2B544]">Diagnostic gratuit</p>
              <h2 className="mt-2 text-xl font-semibold text-white">
                Besoin d&apos;évaluer votre environnement informatique ?
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-[#B9C5E3]">
                Le Scan BabScan dure 60 minutes, sans engagement. Vous recevez un rapport clair sous
                24 h ouvrées.
              </p>
              <GoldButton href="/contact?solution=BabScan" className="mt-4">
                Réserver mon Scan gratuit
              </GoldButton>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-white/[0.02] p-6">
              <p className="mono-label text-[10px] text-[#B9C5E3]/60">À lire ensuite</p>
              <div className="mt-3 space-y-1">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/etudes-conseils/${item.slug}`}
                    className="group flex items-start gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-white/[0.04]"
                  >
                    <span className="mt-0.5 font-mono text-[10px] text-[#F2B544]">
                      {item.category.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="flex-1 text-[13px] font-medium leading-snug text-white group-hover:text-[#FFD879]">
                      {item.title}
                    </span>
                    <ArrowRight
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B9C5E3]/50 transition-transform group-hover:translate-x-0.5 group-hover:text-[#FFD879]"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <p className="mt-8 text-xs leading-relaxed text-[#B9C5E3]/60">
            Contenu rédigé par l&apos;équipe AGDAL IT. Une précision à apporter ?{" "}
            <Link href="/contact" className="text-[#FFD879] underline-offset-4 hover:underline">
              Contactez-nous
            </Link>
            .
          </p>
        </div>
      </article>
    </SiteShell>
  );
}
