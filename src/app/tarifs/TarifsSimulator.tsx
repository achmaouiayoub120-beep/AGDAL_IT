"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";
import { CARE_TIERS, carePrice } from "@/content/v2";

function formatDh(value: number) {
  return new Intl.NumberFormat("fr-MA", { maximumFractionDigits: 0 }).format(value);
}

const GRID_POSTS = [5, 10, 12, 20, 30, 50, 100];

export function TarifsSimulator() {
  const [posts, setPosts] = useState(12);
  const [tierName, setTierName] = useState("Pro");

  const tier = CARE_TIERS.find((item) => item.name === tierName) ?? CARE_TIERS[1];
  const monthly = useMemo(() => carePrice(tierName, posts), [tierName, posts]);
  const from2029 = tierName === "Premium" || posts > 50;

  return (
    <div className="card-bento p-6 md:p-8">
      <div className="flex items-center gap-3 mb-5">
        <span className="w-10 h-10 rounded-xl bg-[#F2B544]/15 border border-[#F2B544]/45 flex items-center justify-center text-[#FFD879]">
          <Calculator className="w-5 h-5" />
        </span>
        <div>
          <h2 className="text-lg md:text-xl font-semibold text-white">Calculer mon prix AGDAL Care</h2>
          <p className="text-xs text-[#B9C5E3] mt-0.5">Grille par poste, en DH HT par mois. Lancement envisagé en 2028.</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Choisir une formule">
        {CARE_TIERS.map((item) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setTierName(item.name)}
            aria-pressed={tierName === item.name}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] ${
              tierName === item.name
                ? "bg-[#F2B544] text-[#021328]"
                : "border border-white/15 text-white hover:border-[#F2B544]/60"
            }`}
          >
            {item.name}
            {item.badge ? " · dès 2029" : ""}
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-[#B9C5E3]">{tier.formula}</p>

      <label htmlFor="posts-range" className="mt-5 block text-sm text-white font-medium">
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
        {monthly !== null ? (
          <>
            <div className="flex items-end justify-between gap-4 flex-wrap">
              <div>
                <p className="mono-label text-[#F2B544]">AGDAL Care · {tier.name} · {posts} poste{posts > 1 ? "s" : ""}</p>
                <p className="mt-1 text-3xl md:text-4xl font-bold text-white tabular-nums">
                  {formatDh(monthly)} <span className="text-base font-medium text-[#B9C5E3]">DH HT / mois</span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-[#B9C5E3]">{tier.sla}</p>
                <p className="text-xs text-[#B9C5E3]">{tier.posts}</p>
              </div>
            </div>
            <p className="mt-3 text-xs text-[#B9C5E3]">
              Soit {formatDh(monthly * 12)} DH HT par an. Mise en service : 100 DH HT par poste, minimum 500 DH HT.
              Engagement de 12 mois, préavis de 2 mois.
            </p>
            {from2029 && (
              <p className="mt-3 inline-block rounded-full bg-[#F2B544] px-3 py-1 text-[11px] font-semibold text-[#021328]">
                Disponible à partir de 2029 sous conditions
              </p>
            )}
          </>
        ) : (
          <div>
            <p className="mono-label text-[#F2B544]">AGDAL Care · Essentiel</p>
            <p className="mt-2 text-sm text-[#B9C5E3]">
              Essentiel est limité à 50 postes maximum. Au-delà, regardez la formule Pro
              (plus de 50 postes : à partir de 2029 sous conditions).
            </p>
          </div>
        )}
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full text-left text-xs text-[#B9C5E3]">
          <caption className="pb-2 text-left text-xs font-medium text-white">
            Grille {tier.name} — exemples de prix DH HT / mois
          </caption>
          <thead>
            <tr>
              <th scope="col" className="py-1 pr-3 font-medium">Postes</th>
              {GRID_POSTS.map((n) => (
                <th key={n} scope="col" className="py-1 pr-3 font-medium tabular-nums">{n}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" className="py-1 pr-3 font-medium">DH HT/mois</th>
              {GRID_POSTS.map((n) => {
                const value = carePrice(tierName, n);
                return (
                  <td key={n} className="py-1 pr-3 tabular-nums">
                    {value === null ? "—" : formatDh(value)}
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        {!from2029 && monthly !== null && (
          <Link
            href="/contact?solution=AGDAL%20Care"
            className="btn-gold inline-flex items-center gap-2 px-5 py-2.5 text-sm focus-visible:outline-none"
          >
            M&apos;inscrire pour le lancement <ArrowRight className="w-4 h-4" />
          </Link>
        )}
        <Link
          href="/solutions/agdal-care"
          className="btn-gold-outline inline-flex items-center gap-2 px-5 py-2.5 text-sm"
        >
          Détail AGDAL Care
        </Link>
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-[#B9C5E3]/75">
        Prix en dirhams hors taxes, selon la grille par poste ci-dessus. Support du lundi au vendredi,
        9 h – 18 h, pas de support 24/24. Les délais de prise en charge sont des délais visés, mesurés
        pendant 3 mois puis écrits dans les contrats. TVA en sus le cas échéant.
      </p>
    </div>
  );
}
