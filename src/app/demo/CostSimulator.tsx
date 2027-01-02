"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, Info, RotateCcw } from "lucide-react";
import { SourceLink } from "@/components/ui/SourceLink";

const formatter = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

function formatDH(value: number) {
  return `${formatter.format(Math.round(value))} DH`;
}

function parseNumber(raw: string, max: number) {
  const value = Number(raw.replace(",", "."));
  if (!Number.isFinite(value) || value < 0) return 0;
  return Math.min(value, max);
}

type Preset = {
  id: string;
  label: string;
  revenue: string;
  days: string;
  posts: string;
  backupTested: boolean;
  ransom: string;
};

const PRESETS: Preset[] = [
  { id: "commerce", label: "Commerce de proximité", revenue: "15000", days: "2", posts: "6", backupTested: false, ransom: "0" },
  { id: "cabinet", label: "Cabinet / profession libérale", revenue: "30000", days: "3", posts: "12", backupTested: false, ransom: "0" },
  { id: "pme", label: "PME industrielle", revenue: "80000", days: "4", posts: "40", backupTested: true, ransom: "0" },
];

export function CostSimulator() {
  const [dailyRevenue, setDailyRevenue] = useState("20000");
  const [days, setDays] = useState("3");
  const [posts, setPosts] = useState("10");
  const [backupTested, setBackupTested] = useState(false);
  const [ransom, setRansom] = useState("0");
  const [activePreset, setActivePreset] = useState<string | null>(null);

  const result = useMemo(() => {
    const revenue = parseNumber(dailyRevenue, 10_000_000);
    const stopDays = parseNumber(days, 90);
    const postCount = parseNumber(posts, 1000);
    const ransomAmount = parseNumber(ransom, 10_000_000);

    const operatingLow = revenue * stopDays * 0.5;
    const operatingHigh = revenue * stopDays;
    const recoveryLow = postCount * 250;
    const recoveryHigh = postCount * 500;
    const totalLow = operatingLow + recoveryLow + ransomAmount;
    const totalHigh = operatingHigh + recoveryHigh + ransomAmount;

    return {
      operatingLow,
      operatingHigh,
      recoveryLow,
      recoveryHigh,
      ransomAmount,
      totalLow,
      totalHigh,
      stopDays,
    };
  }, [dailyRevenue, days, posts, ransom]);

  const applyPreset = (preset: Preset) => {
    setDailyRevenue(preset.revenue);
    setDays(preset.days);
    setPosts(preset.posts);
    setBackupTested(preset.backupTested);
    setRansom(preset.ransom);
    setActivePreset(preset.id);
  };

  const reset = () => {
    setDailyRevenue("20000");
    setDays("3");
    setPosts("10");
    setBackupTested(false);
    setRansom("0");
    setActivePreset(null);
  };

  const inputClass =
    "w-full rounded-xl border border-white/15 bg-[#020B1D] px-3.5 py-2.5 text-sm text-white tabular-nums outline-none transition-colors placeholder:text-white/35 focus-visible:border-[#F2B544] focus-visible:ring-2 focus-visible:ring-[#F2B544]/30";
  const labelClass = "block text-xs font-medium text-[#D7E0F1] mb-2";

  return (
    <div id="cout-incident" className="scroll-mt-28">
      <div className="flex items-center gap-2.5 text-[#FFD879] mb-2">
        <Calculator className="w-4 h-4" aria-hidden="true" />
        <p className="mono-label">Simulateur de coût d&apos;incident</p>
      </div>
      <h2 className="display-section font-bold text-white max-w-3xl">
        Combien coûterait un arrêt de quelques jours ?
      </h2>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#B9C5E3]">
        Un ordre de grandeur pour préparer une décision, pas pour faire peur. Modifiez les hypothèses avec vos chiffres :
        tout reste dans votre navigateur.
      </p>

      <div className="mt-8 grid lg:grid-cols-[1fr_1.05fr] gap-6 items-start">
        <div className="card-bento p-6 md:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] text-[#B9C5E3]/75 mr-1">Exemples :</span>
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset)}
                aria-pressed={activePreset === preset.id}
                className={`rounded-full border px-3 py-1.5 text-[11px] font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] ${
                  activePreset === preset.id
                    ? "border-[#F2B544] bg-[#F2B544] text-[#021328]"
                    : "border-white/15 text-white/85 hover:border-[#F2B544]/60"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="mt-6 grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="cost-revenue" className={labelClass}>
                Chiffre d&apos;affaires journalier
              </label>
              <div className="relative">
                <input
                  id="cost-revenue"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={10_000_000}
                  step={1000}
                  value={dailyRevenue}
                  onChange={(event) => {
                    setDailyRevenue(event.target.value);
                    setActivePreset(null);
                  }}
                  className={`${inputClass} pr-12`}
                />
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#B9C5E3]/70">DH</span>
              </div>
              <p className="mt-1.5 text-[11px] text-[#B9C5E3]/65">Estimation moyenne des ventes par jour ouvert.</p>
            </div>

            <div>
              <label htmlFor="cost-days" className={labelClass}>
                Durée d&apos;arrêt estimée
              </label>
              <div className="relative">
                <input
                  id="cost-days"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={90}
                  step={0.5}
                  value={days}
                  onChange={(event) => {
                    setDays(event.target.value);
                    setActivePreset(null);
                  }}
                  className={`${inputClass} pr-16`}
                />
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#B9C5E3]/70">jours</span>
              </div>
              <p className="mt-1.5 text-[11px] text-[#B9C5E3]/65">Temps sans accès aux outils ou aux données.</p>
            </div>

            <div>
              <label htmlFor="cost-posts" className={labelClass}>
                Nombre de postes de travail
              </label>
              <div className="relative">
                <input
                  id="cost-posts"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={1000}
                  step={1}
                  value={posts}
                  onChange={(event) => {
                    setPosts(event.target.value);
                    setActivePreset(null);
                  }}
                  className={`${inputClass} pr-16`}
                />
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#B9C5E3]/70">postes</span>
              </div>
              <p className="mt-1.5 text-[11px] text-[#B9C5E3]/65">Postes à vérifier, nettoyer ou réinstaller.</p>
            </div>

            <div>
              <label htmlFor="cost-ransom" className={labelClass}>
                Rançon demandée <span className="font-normal text-[#B9C5E3]/65">(optionnel)</span>
              </label>
              <div className="relative">
                <input
                  id="cost-ransom"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={10_000_000}
                  step={1000}
                  value={ransom}
                  onChange={(event) => {
                    setRansom(event.target.value);
                    setActivePreset(null);
                  }}
                  className={`${inputClass} pr-12`}
                />
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#B9C5E3]/70">DH</span>
              </div>
              <p className="mt-1.5 text-[11px] text-[#B9C5E3]/65">Laissez 0 si aucune rançon n&apos;est demandée.</p>
            </div>
          </div>

          <fieldset className="mt-6">
            <legend className={labelClass}>Avez-vous déjà testé une restauration de sauvegarde ?</legend>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={backupTested === true}
                onClick={() => {
                  setBackupTested(true);
                  setActivePreset(null);
                }}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] ${
                  backupTested === true
                    ? "border-[#F2B544] bg-[#F2B544] text-[#021328]"
                    : "border-white/20 text-white/90 hover:border-[#F2B544]/60"
                }`}
              >
                Oui, testée
              </button>
              <button
                type="button"
                aria-pressed={backupTested === false}
                onClick={() => {
                  setBackupTested(false);
                  setActivePreset(null);
                }}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] ${
                  backupTested === false
                    ? "border-[#FF9A9A] bg-[#FF6B6B]/20 text-white"
                    : "border-white/20 text-white/90 hover:border-[#FF9A9A]/70"
                }`}
              >
                Non, jamais testée
              </button>
            </div>
            {!backupTested && (
              <p className="mt-3 rounded-xl border border-[#F2B544]/25 bg-[#F2B544]/[0.06] px-3.5 py-2.5 text-[12px] leading-relaxed text-[#FFE2A8]">
                Une sauvegarde non testée peut rallonger la reprise de 1 à 2 jours. Ajoutez ce délai à votre scénario pour rester prudent.
              </p>
            )}
          </fieldset>

          <button
            type="button"
            onClick={reset}
            className="mt-5 inline-flex items-center gap-2 rounded px-2 py-1 text-xs text-[#B9C5E3] transition-colors hover:text-[#FFD879] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Réinitialiser
          </button>
        </div>

        <div className="card-bento p-6 md:p-7 lg:sticky lg:top-28" aria-live="polite">
          <p className="mono-label text-[#F2B544]">Fourchette indicative</p>
          <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-3xl md:text-4xl font-bold text-white tabular-nums">{formatDH(result.totalLow)}</span>
            <span className="text-[#B9C5E3]">à</span>
            <span className="text-3xl md:text-4xl font-bold dawn-text tabular-nums">{formatDH(result.totalHigh)}</span>
          </div>
          <p className="mt-2 text-xs text-[#B9C5E3]/75">
            Sur {result.stopDays.toLocaleString("fr-FR")} jour{result.stopDays > 1 ? "s" : ""} d&apos;arrêt estimé{result.stopDays > 1 ? "s" : ""}.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <div className="flex items-center justify-between gap-4 text-[13px]">
                <span className="text-[#D7E0F1]">Manque à gagner</span>
                <span className="text-white tabular-nums text-right">
                  {formatDH(result.operatingLow)} – {formatDH(result.operatingHigh)}
                </span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#FFD879] to-[#FF9A3C]"
                  style={{ width: `${result.totalHigh > 0 ? Math.round((result.operatingHigh / result.totalHigh) * 100) : 0}%` }}
                />
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#B9C5E3]/70">
                50 % à 100 % du chiffre d&apos;affaires journalier perdu pendant l&apos;arrêt.
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between gap-4 text-[13px]">
                <span className="text-[#D7E0F1]">Remise en état</span>
                <span className="text-white tabular-nums text-right">
                  {formatDH(result.recoveryLow)} – {formatDH(result.recoveryHigh)}
                </span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#2F7BFF] to-[#6FA8FF]"
                  style={{ width: `${result.totalHigh > 0 ? Math.round((result.recoveryHigh / result.totalHigh) * 100) : 0}%` }}
                />
              </div>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#B9C5E3]/70">
                Forfait indicatif de 250 à 500 DH par poste (diagnostic, nettoyage, réinstallation, vérifications).
              </p>
            </div>

            {result.ransomAmount > 0 && (
              <div>
                <div className="flex items-center justify-between gap-4 text-[13px]">
                  <span className="text-[#D7E0F1]">Rançon demandée</span>
                  <span className="text-white tabular-nums text-right">{formatDH(result.ransomAmount)}</span>
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[#B9C5E3]/70">
                  Montant saisi. Payer ne garantit ni la récupération des données ni l&apos;absence de nouvelles demandes.
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-[11.5px] leading-relaxed text-[#B9C5E3]/85">
            <p className="flex items-start gap-2">
              <Info className="w-3.5 h-3.5 text-[#F2B544] mt-0.5 shrink-0" aria-hidden="true" />
              <span>
                Simulateur pédagogique : il ne remplace ni un diagnostic, ni une assurance, ni un plan de continuité. Il ne compte pas
                les pertes de réputation, les pénalités contractuelles, le temps du dirigeant, ni les obligations liées aux données
                personnelles (loi n° 09-08 <SourceLink id="S3" />).
              </span>
            </p>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/contact?solution=BabScan"
              className="btn-gold inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm"
            >
              M&apos;inscrire pour le lancement <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/tarifs"
              className="inline-flex items-center gap-2 rounded-full border border-[#F2B544]/50 px-5 py-2.5 text-sm font-medium text-[#FFD879] transition-colors hover:bg-[#F2B544]/10"
            >
              Voir les formules de suivi
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
