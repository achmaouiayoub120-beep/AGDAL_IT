"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw, ShieldAlert, ShieldCheck, ShieldQuestion } from "lucide-react";

type Dimension = "Sauvegarde" | "Accès" | "Réseau" | "Réponse";

type Question = {
  id: string;
  dimension: Dimension;
  prompt: string;
  recommendation: string;
};

const QUESTIONS: Question[] = [
  {
    id: "q1",
    dimension: "Sauvegarde",
    prompt: "Sauvegardez-vous vos données critiques au moins une fois par semaine, sur un support distinct de votre ordinateur ?",
    recommendation: "Mettre en place une sauvegarde 3-2-1 : trois copies, deux supports, une copie hors site.",
  },
  {
    id: "q2",
    dimension: "Sauvegarde",
    prompt: "Avez-vous déjà testé une restauration réelle de vos sauvegardes ?",
    recommendation: "Planifier un test de restauration semestriel et noter le temps de reprise.",
  },
  {
    id: "q3",
    dimension: "Accès",
    prompt: "Chaque collaborateur utilise-t-il un compte personnel, sans mot de passe partagé ?",
    recommendation: "Supprimer les comptes partagés et attribuer un compte nominatif à chaque utilisateur.",
  },
  {
    id: "q4",
    dimension: "Accès",
    prompt: "Le compte administrateur est-il distinct du compte utilisé tous les jours par le dirigeant ?",
    recommendation: "Séparer le compte administrateur du compte quotidien et le réserver aux tâches d'administration.",
  },
  {
    id: "q5",
    dimension: "Accès",
    prompt: "La double authentification protège-t-elle au moins la messagerie et les accès critiques (banque, serveur, cloud) ?",
    recommendation: "Activer la double authentification en priorité sur la messagerie, la banque et les accès d'administration.",
  },
  {
    id: "q6",
    dimension: "Réseau",
    prompt: "Le Wi-Fi destiné aux visiteurs est-il séparé du réseau de travail ?",
    recommendation: "Créer un réseau invité isolé du réseau interne et des équipements métier.",
  },
  {
    id: "q7",
    dimension: "Réseau",
    prompt: "Les mises à jour de sécurité sont-elles installées dans un délai de 7 jours sur les postes et les serveurs ?",
    recommendation: "Mettre en place un cycle mensuel de mises à jour avec vérification des postes critiques.",
  },
  {
    id: "q8",
    dimension: "Réseau",
    prompt: "Un pare-feu protège-t-il votre connexion Internet et limite-t-il les accès entrants ?",
    recommendation: "Vérifier le pare-feu de la box ou du routeur et fermer les services d'administration exposés.",
  },
  {
    id: "q9",
    dimension: "Réponse",
    prompt: "Les collaborateurs savent-ils précisément à qui signaler un email suspect ou une alerte de sécurité ?",
    recommendation: "Désigner un référent interne et diffuser une règle simple : ne pas cliquer, signaler immédiatement.",
  },
  {
    id: "q10",
    dimension: "Réponse",
    prompt: "Existe-t-il une procédure écrite, connue de l'équipe, en cas d'incident ou de rançongiciel ?",
    recommendation: "Rédiger une fiche réflexe d'une page : qui appeler, quoi débrancher, quoi ne pas faire.",
  },
];

const DIMENSIONS: Dimension[] = ["Sauvegarde", "Accès", "Réseau", "Réponse"];

function verdict(score: number) {
  if (score >= 70) {
    return {
      label: "Socle solide",
      tone: "text-[#FFD879]",
      stroke: "#FFD879",
      text: "Les fondamentaux sont en place. Le Scan BabScan permet de vérifier les détails et de documenter la démarche.",
    };
  }
  if (score >= 40) {
    return {
      label: "Socle fragile",
      tone: "text-[#F2B544]",
      stroke: "#F2B544",
      text: "Des bases existent, mais un ou deux manques peuvent suffire à bloquer l'activité. Trois actions suffisent souvent à faire la différence.",
    };
  }
  return {
    label: "Exposition élevée",
    tone: "text-[#FF7A7A]",
    stroke: "#FF6B6B",
    text: "Plusieurs fondamentaux manquent. Un rançongiciel ou une suppression accidentelle pourrait coûter plusieurs jours d'activité.",
  };
}

export function DemoSimulator() {
  const [answers, setAnswers] = useState<Record<string, boolean | null>>({});

  const answered = QUESTIONS.filter((q) => typeof answers[q.id] === "boolean").length;
  const complete = answered === QUESTIONS.length;

  const score = useMemo(() => {
    const yes = QUESTIONS.filter((q) => answers[q.id] === true).length;
    return Math.round((yes / QUESTIONS.length) * 100);
  }, [answers]);

  const dimensionScores = useMemo(() => {
    return DIMENSIONS.map((dimension) => {
      const questions = QUESTIONS.filter((q) => q.dimension === dimension);
      const yes = questions.filter((q) => answers[q.id] === true).length;
      return {
        dimension,
        score: Math.round((yes / questions.length) * 100),
        knows: questions.every((q) => typeof answers[q.id] === "boolean"),
      };
    });
  }, [answers]);

  const recommendations = useMemo(() => {
    return QUESTIONS.filter((q) => answers[q.id] === false).slice(0, 3);
  }, [answers]);

  const result = verdict(score);
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = complete ? circumference - (score / 100) * circumference : circumference;

  const reset = () => setAnswers({});

  return (
    <div className="grid lg:grid-cols-[1.35fr_0.65fr] gap-6 items-start">
      <div className="card-bento p-6 md:p-8">
        <div className="flex items-center justify-between gap-4 mb-5">
          <div>
            <h2 className="text-lg md:text-xl font-semibold text-white">Auto-évaluation en 10 questions</h2>
            <p className="text-xs text-[#B9C5E3] mt-1">Répondez honnêtement. Aucune donnée n&apos;est envoyée ni enregistrée.</p>
          </div>
          <span className="mono-label text-[#F2B544] shrink-0">{answered}/10</span>
        </div>

        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mb-6" aria-hidden="true">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#FFD879] to-[#FF9A3C] transition-[width] duration-500"
            style={{ width: `${(answered / QUESTIONS.length) * 100}%` }}
          />
        </div>

        <ol className="space-y-4">
          {QUESTIONS.map((question, index) => {
            const value = answers[question.id];
            return (
              <li key={question.id} className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 md:p-5">
                <div className="flex items-start gap-3">
                  <span className="mono-label text-[#F2B544] mt-1 shrink-0">{String(index + 1).padStart(2, "0")}</span>
                  <div className="flex-1">
                    <p className="text-[14px] md:text-[15px] leading-relaxed text-white">{question.prompt}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        aria-pressed={value === true}
                        onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: true }))}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] ${
                          value === true
                            ? "bg-[#F2B544] text-[#021328] border-[#F2B544]"
                            : "border-white/20 text-white/90 hover:border-[#F2B544]/60"
                        }`}
                      >
                        Oui
                      </button>
                      <button
                        type="button"
                        aria-pressed={value === false}
                        onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: false }))}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] ${
                          value === false
                            ? "bg-[#FF6B6B]/85 text-[#1B0303] border-[#FF6B6B]"
                            : "border-white/20 text-white/90 hover:border-[#FF9A9A]/70"
                        }`}
                      >
                        Non
                      </button>
                      <span className="ml-auto text-[11px] text-[#B9C5E3]/70 self-center">{question.dimension}</span>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <aside className="lg:sticky lg:top-28 space-y-5" aria-live="polite">
        <div className="card-bento p-6 text-center">
          <p className="mono-label text-[#F2B544]">Indice de résilience</p>
          <div className="relative w-40 h-40 mx-auto mt-4">
            <svg viewBox="0 0 130 130" className="w-full h-full -rotate-90" aria-hidden="true">
              <circle cx="65" cy="65" r={radius} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="9" />
              <circle
                cx="65"
                cy="65"
                r={radius}
                fill="none"
                stroke={complete ? result.stroke : "#F2B544"}
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                style={{ transition: "stroke-dashoffset 700ms cubic-bezier(0.22,1,0.36,1), stroke 300ms linear" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-white tabular-nums">{complete ? score : "—"}</span>
              <span className="text-[11px] text-[#B9C5E3]">/ 100</span>
            </div>
          </div>

          {complete ? (
            <>
              <p className={`mt-3 text-lg font-semibold ${result.tone}`}>{result.label}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-[#B9C5E3]">{result.text}</p>
            </>
          ) : (
            <p className="mt-3 text-[13px] text-[#B9C5E3]">
              Répondez aux 10 questions pour obtenir votre indice et vos trois priorités.
            </p>
          )}

          <div className="mt-5 grid grid-cols-2 gap-2 text-left">
            {dimensionScores.map((item) => (
              <div key={item.dimension} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2">
                <p className="text-[11px] text-[#B9C5E3]">{item.dimension}</p>
                <p className="text-sm font-semibold text-white tabular-nums">{item.knows ? `${item.score}%` : "—"}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={reset}
            className="mt-4 inline-flex items-center gap-2 text-xs text-[#B9C5E3] hover:text-[#FFD879] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] rounded px-2 py-1"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Recommencer
          </button>
        </div>

        {complete && (
          <div className="card-bento p-6">
            {recommendations.length > 0 ? (
              <>
                <div className="flex items-center gap-2 text-[#FFD879] mb-3">
                  <ShieldAlert className="w-4 h-4" />
                  <h3 className="text-sm font-semibold text-white">Vos 3 priorités</h3>
                </div>
                <ol className="space-y-3 text-[13px] text-[#B9C5E3]">
                  {recommendations.map((question, index) => (
                    <li key={question.id} className="flex gap-2.5">
                      <span className="text-[#F2B544] font-semibold">{index + 1}.</span>
                      <span>{question.recommendation}</span>
                    </li>
                  ))}
                </ol>
              </>
            ) : (
              <div className="flex items-start gap-2.5 text-[13px] text-[#B9C5E3]">
                <ShieldCheck className="w-4 h-4 text-[#FFD879] mt-0.5 shrink-0" />
                <p>
                  Aucun manque déclaré. Un Scan BabScan permettra de vérifier ces réponses sur le terrain et de documenter les preuves.
                </p>
              </div>
            )}

            <Link href="/contact?solution=BabScan" className="btn-gold mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm">
              M&apos;inscrire pour le lancement <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 flex gap-3">
          <ShieldQuestion className="w-4 h-4 text-[#F2B544] mt-0.5 shrink-0" />
          <p className="text-[12px] leading-relaxed text-[#B9C5E3]/85">
            Ce simulateur est pédagogique : il ne remplace pas un diagnostic. Il ne teste aucun système et ne collecte aucune donnée.
          </p>
        </div>
      </aside>
    </div>
  );
}
