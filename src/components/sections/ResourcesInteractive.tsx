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
} from "lucide-react";
import { EnSavoirPlusLink } from "@/components/ui/Primitives";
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
  const { articlesHeadingBefore, articlesHeadingHighlight, newsletter, academyCard } =
    RESOURCES_CONTENT;

  const [selectedCategory, setSelectedCategory] = useState<
    "Tous" | ArticleItem["category"]
  >("Tous");
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  // Newsletter state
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
    <section id="articles" className="py-5 bg-[#000814]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left 9 cols: Articles Heading + 4 Article Cards */}
        <div className="xl:col-span-9 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-[3px] h-7 rounded-full bg-gradient-to-b from-[#FFD879] to-[#D9932A]" />
              <h2 className="text-2xl md:text-[28px] font-bold text-white">
                {articlesHeadingBefore}
                <span className="gold-text">{articlesHeadingHighlight}</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {searchOpen && (
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#B9C5E3] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filtrer par mot-clé..."
                    className="pl-8 pr-3 py-1.5 rounded-full bg-[#081528] border border-white/15 text-xs text-white focus:outline-none focus:border-[#F2B544]"
                  />
                </div>
              )}
              <button
                type="button"
                onClick={() => {
                  setSearchOpen((v) => !v);
                  setSelectedCategory("Tous");
                }}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#FFD879] hover:text-white transition-colors cursor-pointer"
              >
                <span>Voir tous les articles</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {searchOpen && (
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "px-3.5 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer",
                    selectedCategory === cat
                      ? "bg-[#F2B544] text-[#0A1230] border-[#F2B544]"
                      : "bg-[#081528] text-[#B9C5E3] border-white/15 hover:border-[#F2B544]/50"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {filteredArticles.length === 0 ? (
            <div className="glass-card p-8 text-center text-sm text-[#B9C5E3]">
              Aucun article ne correspond à votre recherche.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredArticles.map((article) => (
                <article
                  key={article.slug}
                  className="glass-card glass-card-interactive overflow-hidden flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="relative h-24 w-full overflow-hidden">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#081528] via-transparent to-black/35" />
                      <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#061326]/90 border border-[#F2B544]/50 text-[11px] font-medium text-[#FFD879]">
                        {article.category}
                      </span>
                    </div>

                    <div className="p-3.5 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[11.5px] text-[#B9C5E3]">
                        <Calendar className="w-3.5 h-3.5 text-[#F2B544]" />
                        <span>{article.date}</span>
                      </div>
                      <h3 className="text-[15.5px] font-bold text-white leading-snug">
                        {article.title}
                      </h3>
                      <p className="text-[12.5px] text-[#B9C5E3] leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 pt-1">
                    <EnSavoirPlusLink
                      href={`/etudes-conseils/${article.slug}`}
                      label="Lire l'article"
                    />
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Right 3 cols: Newsletter + AGDAL Academy */}
        <div className="xl:col-span-3 space-y-4">
          {/* Newsletter Card */}
          <div className="glass-card p-5 space-y-3 border-[#F2B544]/35">
            <div className="flex items-center gap-2.5">
              <Send className="w-5 h-5 text-[#F2B544]" />
              <h3 className="text-[17px] font-bold text-white">
                {newsletter.title}
              </h3>
            </div>
            <p className="text-[12.5px] text-[#B9C5E3] leading-relaxed">
              {newsletter.description}
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="flex items-center rounded-xl bg-[#051022] border border-white/15 focus-within:border-[#F2B544] overflow-hidden">
                <span className="pl-3 text-[#B9C5E3]">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={newsletter.placeholder}
                  aria-label="Votre adresse email"
                  className="w-full bg-transparent px-2.5 py-2.5 text-xs text-white placeholder:text-[#B9C5E3]/70 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={nlStatus === "loading"}
                  aria-label="S'inscrire à la newsletter"
                  className="btn-gold px-3.5 py-2.5 rounded-none rounded-r-xl shrink-0"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {nlMessage && (
                <p
                  className={cn(
                    "text-[11.5px]",
                    nlStatus === "success" ? "text-[#25B26B]" : "text-amber-400"
                  )}
                >
                  {nlMessage}
                </p>
              )}
            </form>
          </div>

          {/* AGDAL Academy Promo Card */}
          <div className="glass-card glass-card-interactive relative overflow-hidden p-4 min-h-[126px] flex items-center">
            <div className="absolute right-0 inset-y-0 w-[48%]">
              <Image
                src="/assets/academy-class.jpg"
                alt="Formation AGDAL Academy"
                fill
                className="object-cover object-top"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, #081528 0%, rgba(8,21,40,0.65) 45%, transparent 100%), linear-gradient(180deg, transparent 58%, #081528 100%)",
                }}
              />
            </div>

            <div className="relative z-10 max-w-[62%] space-y-1.5">
              <GraduationCap className="w-6 h-6 text-[#F2B544]" />
              <h3 className="text-[16px] font-bold text-white">
                {academyCard.title}
              </h3>
              <p className="text-[11.5px] text-[#B9C5E3] leading-snug">
                {academyCard.description}
              </p>
              <Link
                href="/solutions/agdal-academy"
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#FFD879] hover:underline pt-1"
              >
                <span>{academyCard.cta}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
