"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";
import { CARE_TIERS } from "@/content/v2";

function formatDh(value: number) {
  return new Intl.NumberFormat("fr-MA", { maximumFractionDigits: 0 }).format(value);
}

export function TarifsSimulator() {
  const [posts, setPosts] = useState(12);

  const result = useMemo(() => {
    if (posts > 100) {
      return {
        tier: null,
        monthly: null,
        note: "Au-delà de 100 postes, le périmètre est étudié sur devis après diagnostic.",
      };
    }
    const tier = CARE_TIERS.find((item) => posts <= item.maxPosts) ?? null;
    const monthly = tier ? Number(tier.price.replace(/\s/g, "")) : null;
    return { tier, monthly, note: tier ? `Formule recommandée pour ${posts} poste${posts > 1 ? "s" : ""}.` : "" };
  }, [posts]);

  return (
    <div className="card-bento p-6 md:p-8">
      <div className="flex items-center gap-3 mb-5">
        <span className="w-10 h-10 rounded-xl bg-[#F2B544]/15 border border-[#F2B544]/45 flex items-center justify-center text-[#FFD879]">
          <Calculator className="w-5 h-5" />
        </span>
        <div>
          <h2 className="text-lg md:text-xl font-semibold text-white">Estimer mon budget Care</h2>
          <p className="text-xs text-[#B9C5E3] mt-0.5">Estimation indicative, sans engagement.</p>
        </div>
      </div>

      <label htmlFor="posts-range" className="block text-sm text-white font-medium">
        Nombre de postes à couvrir
      </label>
      <div className="mt-2 flex items-center gap-4">
        <input
          id="posts-range"
          type="range"
          min={1}
          max={120}
          step={1}
          value={posts}
          onChange={(event) => setPosts(Number(event.target.value))}
          className="flex-1 accent-[#F2B544] cursor-pointer"
          aria-valuemin={1}
          aria-valuemax={120}
          aria-valuenow={posts}
          aria-valuetext={`${posts} postes`}
        />
        <input
          type="number"
          min={1}
          max={120}
          value={posts}
          onChange={(event) => {
            const next = Number(event.target.value);
            if (Number.isFinite(next)) setPosts(Math.min(120, Math.max(1, Math.round(next))));
          }}
          aria-label="Nombre de postes (saisie directe)"
          className="w-20 rounded-lg border border-white/15 bg-[#030D22] px-3 py-2 text-center text-white font-mono-data focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]"
        />
      </div>

      <div className="mt-6 rounded-2xl border border-[#F2B544]/35 bg-[#03102A]/80 p-5" aria-live="polite">
        {result.tier ? (
          <>
            <div className="flex items-end justify-between gap-4 flex-wrap">
              <div>
                <p className="mono-label text-[#F2B544]">AGDAL Care · {result.tier.name}</p>
                <p className="mt-1 text-3xl md:text-4xl font-bold text-white tabular-nums">
                  {formatDh(result.monthly ?? 0)} <span className="text-base font-medium text-[#B9C5E3]">DH HT / mois</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-[#B9C5E3]">{result.tier.sla}</p>
                <p className="text-xs text-[#B9C5E3]">{result.tier.posts}</p>
              </div>
            </div>
            <p className="mt-3 text-xs text-[#B9C5E3]">
              {result.note} Soit un ordre de grandeur de {formatDh((result.monthly ?? 0) * 12)} DH HT par an.
            </p>
          </>
        ) : (
          <div>
            <p className="mono-label text-[#F2B544]">AGDAL Care · Sur devis</p>
            <p className="mt-2 text-sm text-[#B9C5E3]">{result.note}</p>
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          href="/contact?solution=AGDAL%20Care"
          className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 text-sm focus-visible:outline-none"
        >
          Demander un devis <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/solutions/agdal-care"
          className="btn-gold-outline inline-flex items-center gap-2 px-5 py-2.5 text-sm"
        >
          Détail AGDAL Care
        </Link>
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-[#B9C5E3]/75">
        Tarifs indicatifs du Business Plan AGDAL IT, en dirhams hors taxes. Le devis définitif dépend du périmètre, du matériel et des options. TVA en sus le cas échéant.
      </p>
    </div>
  );
}
