"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  GraduationCap,
  Mail,
  Search,
  Send,
  X,
} from "lucide-react";
import { SplitText } from "@/components/motion/SplitText";
import { ARTICLES_DATA, RESOURCES_CONTENT, type ArticleItem } from "@/content/site";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"Tous" | ArticleItem["category"]> = [
  "Tous",
  "Cybersécurité",
  "Cloud",
  "Conseils",
  "Bulletin",
];

export function ResourcesInteractive() {
  const { newsletter, academyCard } = RESOURCES_CONTENT;

  const [selectedCategory, setSelectedCategory] = useState<
    "Tous" | ArticleItem["category"]
  >("Tous");
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const [email, setEmail] = useState("");
  const [nlStatus, setNlStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [nlMessage, setNlMessage] = useState("");

  const filteredArticles = useMemo(() => {
    return ARTICLES_DATA.filter((a) => {
      const catOk =
        selectedCategory === "Tous" || a.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const qOk =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [selectedCategory, query]);

  async function handleNewsletterSubmit(e: React.FormEvent) {
    e.preventDefault();
    setNlStatus("loading");
    setNlMessage("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const json = await res.json();
      if (!res.ok) {
        setNlStatus("error");
        setNlMessage(json.error || "Adresse email invalide.");
        return;
      }
      setNlStatus("success");
      setNlMessage(json.message);
      setEmail("");
    } catch {
      setNlStatus("error");
      setNlMessage("Erreur réseau. Veuillez réessayer.");
    }
  }

  return (
    <section id="articles" className="relative scroll-mt-24 bg-[#020817] py-16 md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_500px_at_95%_0%,rgba(47,128,255,0.08),transparent_60%)]"
      />
      <div className="relative mx-auto grid max-w-[1240px] grid-cols-1 gap-8 px-6 md:px-10 xl:grid-cols-12">
        {/* ARTICLES */}
        <div className="space-y-7 xl:col-span-9">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mono-label text-[#F2B544]">
                {RESOURCES_CONTENT.articlesHeadingBefore}
                {RESOURCES_CONTENT.articlesHeadingHighlight}
              </p>
              <SplitText
                as="h2"
                text="Comprendre avant d'investir."
                highlightWords={["investir."]}
                className="mt-3 display-section font-bold text-white"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setSearchOpen((v) => !v);
                if (searchOpen) setQuery("");
              }}
              aria-expanded={searchOpen}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#F2B544]/45 bg-[#061326]/70 px-4 py-2 text-[13px] font-medium text-[#FFD879] transition-colors hover:border-[#FFD879] hover:text-white md:self-auto"
            >
              {searchOpen ? (
                <>
                  <X className="h-3.5 w-3.5" aria-hidden="true" /> Fermer la recherche
                </>
              ) : (
                <>
                  <Search className="h-3.5 w-3.5" aria-hidden="true" /> Rechercher
                </>
              )}
            </button>
          </div>

          {searchOpen && (
            <div className="relative max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B9C5E3]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filtrer par mot-clé..."
                aria-label="Filtrer les articles par mot-clé"
                className="w-full rounded-full border border-white/15 bg-[#061326] py-2.5 pl-10 pr-4 text-[13px] text-white placeholder:text-[#B9C5E3]/60 focus:border-[#F2B544] focus:outline-none"
              />
            </div>
          )}

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par catégorie">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={selectedCategory === cat}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  selectedCategory === cat
                    ? "border-[#F2B544] bg-[#F2B544] text-[#021328]"
                    : "border-white/12 bg-white/[0.03] text-[#B9C5E3] hover:border-[#F2B544]/50 hover:text-white"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredArticles.length === 0 ? (
            <div className="card-bento p-8 text-center text-sm text-[#B9C5E3]">
              Aucun article ne correspond à votre recherche.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {filteredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group card-bento flex h-full flex-col overflow-hidden"
                >
                  <Link
                    href={`/etudes-conseils/${article.slug}`}
                    className="relative block aspect-[16/9] overflow-hidden"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <Image
                      src={article.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#061326] via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full border border-[#F2B544]/45 bg-[#04102A]/85 px-3 py-1 text-[11px] font-medium text-[#FFD879] backdrop-blur-md">
                      {article.category}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <div className="flex items-center gap-3 text-[11px] text-[#B9C5E3]/75">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3 w-3 text-[#F2B544]" aria-hidden="true" />
                        {article.date}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="mt-2.5 text-[17px] font-semibold leading-snug text-white">
                      <Link
                        href={`/etudes-conseils/${article.slug}`}
                        className="transition-colors hover:text-[#FFD879]"
                      >
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[#B9C5E3]">
                      {article.excerpt}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-[13px] font-medium text-[#FFD879]">
                      Lire l&apos;article
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* COLONNE LATÉRALE */}
        <aside className="space-y-5 xl:col-span-3">
          <div className="card-bento border-[#F2B544]/35 p-6">
            <div className="flex items-center gap-2.5">
              <span className="icon-tile flex h-9 w-9 items-center justify-center rounded-xl">
                <Send className="h-3.5 w-3.5 text-[#FFD879]" aria-hidden="true" />
              </span>
              <h3 className="text-[17px] font-semibold text-white">{newsletter.title}</h3>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-[#B9C5E3]">
              {newsletter.description}
            </p>
            <form onSubmit={handleNewsletterSubmit} className="mt-4 space-y-2.5">
              <div className="flex items-center overflow-hidden rounded-full border border-white/15 bg-[#04102A] focus-within:border-[#F2B544]">
                <span className="pl-3.5 text-[#B9C5E3]" aria-hidden="true">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={newsletter.placeholder}
                  aria-label="Votre adresse email"
                  className="w-full min-w-0 bg-transparent px-2.5 py-2.5 text-xs text-white placeholder:text-[#B9C5E3]/60 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={nlStatus === "loading"}
                  aria-label="S'inscrire à la lettre d'information"
                  className="btn-gold mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                >
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              {nlMessage && (
                <p
                  role="status"
                  className={cn(
                    "text-[11.5px] leading-relaxed",
                    nlStatus === "success" ? "text-[#8FF0C0]" : "text-amber-300"
                  )}
                >
                  {nlMessage}
                </p>
              )}
              <p className="text-[10.5px] leading-relaxed text-[#B9C5E3]/55">
                Inscription sans engagement. Désinscription possible à tout moment.
              </p>
            </form>
          </div>

          <div className="card-bento relative overflow-hidden p-5">
            <div className="absolute inset-y-0 right-0 w-[46%]">
              <Image
                src="/assets/real/bureau-pme-maroc.webp"
                alt=""
                fill
                sizes="220px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(90deg,#061326_0%,rgba(6,19,38,0.6)_50%,transparent_100%),linear-gradient(180deg,transparent_55%,#061326_100%)]"
              />
            </div>
            <div className="relative z-10 max-w-[64%]">
              <GraduationCap className="h-5 w-5 text-[#FFD879]" aria-hidden="true" />
              <h3 className="mt-2.5 text-[16px] font-semibold text-white">{academyCard.title}</h3>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#B9C5E3]">
                {academyCard.description}
              </p>
              <Link
                href="/solutions/agdal-academy"
                className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#FFD879] hover:text-white"
              >
                {academyCard.cta}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 text-[11.5px] leading-relaxed text-[#B9C5E3]/75">
            Les contenus publiés sont rédigés par l&apos;équipe AGDAL IT et vérifiés avant
            publication. Une correction ?{" "}
            <Link href="/contact" className="text-[#FFD879] hover:text-white">
              Écrivez-nous
            </Link>
            .
          </div>
        </aside>
      </div>
    </section>
  );
}
