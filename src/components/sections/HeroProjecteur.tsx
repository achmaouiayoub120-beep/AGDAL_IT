"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, RotateCcw, ShieldAlert, Sparkles } from "lucide-react";
import { HOME_V3 } from "@/content/home-v3";
import { SplitText } from "@/components/motion/SplitText";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

const { hero } = HOME_V3;
const { projector } = hero;
const ANGLES = projector.angles;
const VIEW_W = 560;
const VIEW_H = 440;
const STEP = Math.round(
  (projector.scoreEnd - projector.scoreStart) / ANGLES.length
);

/* ---------- Compteur animé de l'indice ---------- */

function AnimatedScore({ value, reduced }: { value: number; reduced: boolean }) {
  const [display, setDisplay] = useState(value);
  const previous = useRef(value);

  useEffect(() => {
    if (reduced) {
      previous.current = value;
      return;
    }
    const from = previous.current;
    const to = value;
    previous.current = value;
    if (from === to) return;

    let frame = 0;
    const start = performance.now();
    const duration = 650;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(from + (to - from) * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, reduced]);

  return <span className="tabular-nums">{reduced ? value : display}</span>;
}

/* ---------- Géométrie isométrique de la scène ---------- */

/** Parallélogramme sur la façade gauche du bâtiment (u vers le centre, v vers le bas). */
function leftPanel(u0: number, u1: number, v0: number, v1: number) {
  const p = (u: number, v: number): [number, number] => [
    188 + 92 * u,
    196 + 46 * u + 120 * v,
  ];
  const [ax, ay] = p(u0, v0);
  const [bx, by] = p(u1, v0);
  const [cx, cy] = p(u1, v1);
  const [dx, dy] = p(u0, v1);
  return `M${ax} ${ay} L${bx} ${by} L${cx} ${cy} L${dx} ${dy} Z`;
}

/** Parallélogramme sur la façade droite du bâtiment. */
function rightPanel(u0: number, u1: number, v0: number, v1: number) {
  const p = (u: number, v: number): [number, number] => [
    280 + 92 * u,
    242 - 46 * u + 120 * v,
  ];
  const [ax, ay] = p(u0, v0);
  const [bx, by] = p(u1, v0);
  const [cx, cy] = p(u1, v1);
  const [dx, dy] = p(u0, v1);
  return `M${ax} ${ay} L${bx} ${by} L${cx} ${cy} L${dx} ${dy} Z`;
}

const WINDOW_COLUMNS: Array<[number, number]> = [
  [0.12, 0.3],
  [0.41, 0.59],
  [0.7, 0.88],
];
const WINDOW_ROWS: Array<[number, number]> = [
  [0.1, 0.28],
  [0.38, 0.56],
  [0.66, 0.84],
];
const WINDOW_TONES = [
  "#FFD879",
  "#1E4A8F",
  "#5BB8FF",
  "#0E2652",
  "#FFD879",
  "#14336B",
  "#0E2652",
  "#FFD879",
  "#1E4A8F",
];

function BuildingWindows({ side }: { side: "left" | "right" }) {
  const make = side === "left" ? leftPanel : rightPanel;
  const tones = side === "left" ? WINDOW_TONES : [...WINDOW_TONES].reverse();
  return (
    <g>
      {WINDOW_ROWS.map(([v0, v1], rowIndex) =>
        WINDOW_COLUMNS.map(([u0, u1], columnIndex) => {
          const fill =
            tones[(rowIndex * WINDOW_COLUMNS.length + columnIndex) % tones.length];
          return (
            <path
              key={`${side}-${u0}-${v0}`}
              d={make(u0, u1, v0, v1)}
              fill={fill}
              opacity={fill === "#0E2652" ? 0.75 : 0.92}
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="0.6"
            />
          );
        })
      )}
    </g>
  );
}

/* ---------- Scène SVG isométrique ---------- */

function ProjectorScene({
  activeId,
  litCount,
  uid,
}: {
  activeId: string | null;
  litCount: number;
  uid: string;
}) {
  const active = activeId ? ANGLES.find((angle) => angle.id === activeId) : null;
  const cx = active ? (active.x / 100) * VIEW_W : VIEW_W / 2;
  const cy = active ? (active.y / 100) * VIEW_H : VIEW_H / 2;
  const allLit = litCount === ANGLES.length;
  const shade = allLit ? 0.22 : active ? 0.7 : 0.84;

  const floorPoints: Array<[number, number]> = [
    [280, 205],
    [500, 315],
    [280, 425],
    [60, 315],
  ];

  return (
    <>
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`${uid}-bg`} cx="50%" cy="45%" r="75%">
            <stop offset="0%" stopColor="#0B2550" />
            <stop offset="55%" stopColor="#061430" />
            <stop offset="100%" stopColor="#020B1D" />
          </radialGradient>
          <linearGradient id={`${uid}-floor`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0C2450" />
            <stop offset="100%" stopColor="#040E22" />
          </linearGradient>
          <linearGradient id={`${uid}-roof`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3C7CE0" />
            <stop offset="100%" stopColor="#13346E" />
          </linearGradient>
          <linearGradient id={`${uid}-left`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E2454" />
            <stop offset="100%" stopColor="#06132D" />
          </linearGradient>
          <linearGradient id={`${uid}-right`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#091A3A" />
            <stop offset="100%" stopColor="#030B1B" />
          </linearGradient>
          <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFE296" />
            <stop offset="55%" stopColor="#F2B544" />
            <stop offset="100%" stopColor="#D9932A" />
          </linearGradient>
          <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFD879" stopOpacity="0.5" />
            <stop offset="45%" stopColor="#5BB8FF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#5BB8FF" stopOpacity="0" />
          </radialGradient>
          <filter id={`${uid}-soft`} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>

        {/* Fond */}
        <rect width={VIEW_W} height={VIEW_H} fill={`url(#${uid}-bg)`} />
        {[
          [52, 64],
          [118, 38],
          [230, 52],
          [320, 30],
          [510, 186],
          [34, 150],
          [530, 56],
          [176, 118],
          [478, 398],
        ].map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i % 3 === 0 ? 1.4 : 1}
            fill={i % 4 === 0 ? "#FFD879" : "#B9C5E3"}
            opacity={0.3}
          />
        ))}

        {/* Sol isométrique */}
        <ellipse cx="280" cy="325" rx="240" ry="105" fill="#0E3A80" opacity="0.22" filter={`url(#${uid}-soft)`} />
        <path
          d={`M${floorPoints.map((p) => p.join(" ")).join(" L")} Z`}
          fill={`url(#${uid}-floor)`}
          stroke="rgba(91,184,255,0.32)"
          strokeWidth="1.2"
        />
        {[0.82, 0.64, 0.46, 0.28].map((factor) => {
          const scaled = floorPoints
            .map(([x, y]) => [
              280 + (x - 280) * factor,
              315 + (y - 315) * factor,
            ])
            .map((p) => p.join(" "));
          return (
            <path
              key={factor}
              d={`M${scaled.join(" L")} Z`}
              fill="none"
              stroke="rgba(91,184,255,0.13)"
              strokeWidth="1"
            />
          );
        })}

        {/* Liaisons données */}
        <g fill="none" strokeLinecap="round">
          <path
            d="M258 178 C 330 130, 380 108, 432 100"
            stroke="rgba(91,184,255,0.4)"
            strokeWidth="1.2"
            strokeDasharray="3 5"
          />
          <path
            d="M360 214 C 374 196, 378 180, 386 168"
            stroke="rgba(242,181,68,0.45)"
            strokeWidth="1.2"
            strokeDasharray="3 5"
          />
          <path
            d="M330 306 C 366 316, 392 322, 410 326"
            stroke="rgba(91,184,255,0.4)"
            strokeWidth="1.2"
            strokeDasharray="3 5"
          />
          <path
            d="M174 286 C 186 290, 196 300, 210 312"
            stroke="rgba(91,184,255,0.35)"
            strokeWidth="1.2"
            strokeDasharray="3 5"
          />
        </g>

        {/* Bâtiment principal */}
        <g>
          {/* Toit */}
          <path
            d="M280 150 L372 196 L280 242 L188 196 Z"
            fill={`url(#${uid}-roof)`}
            stroke="rgba(91,184,255,0.55)"
            strokeWidth="1.2"
          />
          <path
            d="M280 150 L372 196 L280 242 L188 196 Z"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="0.8"
            transform="translate(0 5) scale(1)"
            opacity="0"
          />
          {/* Acrotère */}
          <path
            d="M280 141 L377 189.5 L372 196 L280 150 L188 196 L183 189.5 Z"
            fill="#2F6AC8"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="0.8"
          />
          {/* Cheminée / antenne */}
          <line x1="280" y1="150" x2="280" y2="111" stroke="#5BB8FF" strokeWidth="2" strokeLinecap="round" />
          <circle cx="280" cy="107" r="3.4" fill="#FFD879" />
          <circle cx="280" cy="107" r="8" fill="#FFD879" opacity="0.22" />

          {/* Façade gauche */}
          <path
            d="M188 196 L280 242 L280 362 L188 316 Z"
            fill={`url(#${uid}-left)`}
            stroke="rgba(91,184,255,0.28)"
            strokeWidth="1"
          />
          {/* Façade droite */}
          <path
            d="M280 242 L372 196 L372 316 L280 362 Z"
            fill={`url(#${uid}-right)`}
            stroke="rgba(91,184,255,0.28)"
            strokeWidth="1"
          />

          <BuildingWindows side="left" />
          <BuildingWindows side="right" />

          {/* Porte d'entrée */}
          <path
            d={leftPanel(0.4, 0.62, 0.68, 0.97)}
            fill="#07162F"
            stroke="rgba(242,181,68,0.55)"
            strokeWidth="1"
          />
          <circle cx="242" cy="337" r="1.7" fill="#FFD879" />

          {/* Logo bouclier sur le toit */}
          <g transform="translate(280 178)">
            <path
              d="M0 -17 L14 -10 L14 3 C14 11 7 17 0 20 C-7 17 -14 11 -14 3 L-14 -10 Z"
              fill="#061430"
              stroke={`url(#${uid}-gold)`}
              strokeWidth="2"
            />
            <path
              d="M0 -9 L7 -5.5 L7 2 C7 6.5 3.5 10 0 12 C-3.5 10 -7 6.5 -7 2 L-7 -5.5 Z"
              fill="#FFD879"
              opacity="0.25"
            />
            <circle cx="0" cy="1" r="3" fill="#FFD879" />
          </g>
        </g>

        {/* Baie de serveurs (gauche) */}
        <g>
          <path d="M118 262 L150 246 L182 262 L150 278 Z" fill="#173768" stroke="rgba(91,184,255,0.45)" strokeWidth="0.8" />
          <path d="M118 262 L150 278 L150 332 L118 316 Z" fill="#0A1B3C" stroke="rgba(91,184,255,0.35)" strokeWidth="0.8" />
          <path d="M150 278 L182 262 L182 316 L150 332 Z" fill="#061228" stroke="rgba(91,184,255,0.3)" strokeWidth="0.8" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row}>
              <line
                x1={118 + 0.5}
                y1={272 + row * 13}
                x2={150}
                y2={288 + row * 13}
                stroke="rgba(185,197,227,0.22)"
                strokeWidth="1"
              />
              <circle cx="124" cy={275 + row * 13} r="1.5" fill={row === 1 ? "#FFD879" : "#5BB8FF"} />
              <circle cx="130" cy={278 + row * 13} r="1.5" fill={row === 2 ? "#25B26B" : "#5BB8FF"} opacity="0.8" />
              <line
                x1={156}
                y1={284 + row * 13}
                x2={176}
                y2={274 + row * 13}
                stroke="rgba(185,197,227,0.16)"
                strokeWidth="1.4"
              />
            </g>
          ))}
        </g>

        {/* Routeur Wi-Fi (gauche haut) */}
        <g>
          <path d="M78 228 L98 218 L120 230 L100 240 Z" fill="#173768" stroke="rgba(91,184,255,0.45)" strokeWidth="0.8" />
          <path d="M78 228 L100 240 L100 254 L78 242 Z" fill="#0A1B3C" stroke="rgba(91,184,255,0.35)" strokeWidth="0.8" />
          <path d="M100 240 L120 230 L120 244 L100 254 Z" fill="#061228" stroke="rgba(91,184,255,0.3)" strokeWidth="0.8" />
          <line x1="88" y1="230" x2="86" y2="214" stroke="#5BB8FF" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="111" y1="232" x2="113" y2="216" stroke="#5BB8FF" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M74 207 C 82 198, 96 196, 106 201" fill="none" stroke="#FFD879" strokeWidth="1.4" strokeLinecap="round" opacity="0.85" />
          <path d="M68 213 C 79 200, 100 197, 114 206" fill="none" stroke="#FFD879" strokeWidth="1.4" strokeLinecap="round" opacity="0.45" />
          <circle cx="108" cy="234" r="1.5" fill="#25B26B" />
        </g>

        {/* Nuage de sauvegarde (droite haut) */}
        <g transform="translate(460 96)">
          <circle r="46" fill="#2F80FF" opacity="0.1" />
          <path
            d="M-28 10 C-41 10, -44 -7, -30 -12 C-28 -28, -8 -34, 4 -23 C16 -30, 34 -22, 34 -8 C45 -6, 45 10, 33 10 Z"
            fill="#0C2452"
            stroke="#5BB8FF"
            strokeWidth="1.6"
          />
          <path
            d="M-6 2 L-6 -10 M-6 -10 L-12 -4 M-6 -10 L0 -4"
            fill="none"
            stroke="#FFD879"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 1 L14 -7 M14 -7 L9 -2 M14 -7 L19 -2"
            fill="none"
            stroke="#5BB8FF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M-22 -2 C-26 -8, -24 -16, -18 -20"
            fill="none"
            stroke="#5BB8FF"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>

        {/* Poste administrateur (droite bas) */}
        <g>
          <path d="M390 338 L438 362 L470 346 L422 322 Z" fill="#0D2350" stroke="rgba(91,184,255,0.35)" strokeWidth="0.9" />
          <path d="M390 338 L438 362 L438 372 L390 348 Z" fill="#07142D" />
          <path d="M438 362 L470 346 L470 356 L438 372 Z" fill="#040C1D" />
          {/* Écran */}
          <path d="M404 296 L444 316 L444 352 L404 332 Z" fill="#0A1C40" stroke="#5BB8FF" strokeWidth="1.4" />
          <path d="M409 303 L439 318 L439 344 L409 329 Z" fill="#0F2C60" />
          <line x1="414" y1="312" x2="432" y2="321" stroke="#FFD879" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="414" y1="318" x2="426" y2="324" stroke="#5BB8FF" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="414" y1="324" x2="429" y2="331" stroke="#B9C5E3" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
          <path d="M424 340 L424 350" stroke="#5BB8FF" strokeWidth="2" />
        </g>

        {/* Procédure d'incident (document, droite) */}
        <g transform="rotate(-7 396 170)">
          <rect x="370" y="138" width="52" height="66" rx="7" fill="#0A1B3C" stroke="#F2B544" strokeWidth="1.4" />
          <rect x="378" y="148" width="36" height="4" rx="2" fill="#FFD879" opacity="0.85" />
          <rect x="378" y="158" width="28" height="3" rx="1.5" fill="#B9C5E3" opacity="0.45" />
          <rect x="378" y="166" width="32" height="3" rx="1.5" fill="#B9C5E3" opacity="0.35" />
          <rect x="378" y="174" width="22" height="3" rx="1.5" fill="#B9C5E3" opacity="0.35" />
          <circle cx="409" cy="192" r="7" fill="#2A0B10" stroke="#FF5A5F" strokeWidth="1.2" />
          <line x1="409" y1="188" x2="409" y2="193" stroke="#FF9BA0" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="409" cy="196" r="0.9" fill="#FF9BA0" />
        </g>
      </svg>

      {/* Voile sombre + faisceau du projecteur */}
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          <mask id={`${uid}-mask`} maskUnits="userSpaceOnUse" x="0" y="0" width={VIEW_W} height={VIEW_H}>
            <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill="white" />
            <motion.circle
              initial={false}
              animate={{ cx, cy, r: active ? 118 : allLit ? 0 : 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              fill="black"
            />
          </mask>
        </defs>
        <rect
          x="0"
          y="0"
          width={VIEW_W}
          height={VIEW_H}
          fill="#020B1D"
          fillOpacity={shade}
          mask={`url(#${uid}-mask)`}
          style={{ transition: "fill-opacity 600ms cubic-bezier(0.22, 1, 0.36, 1)" }}
        />
        {active && (
          <motion.circle
            initial={false}
            animate={{ cx, cy }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            r="128"
            fill={`url(#${uid}-glow)`}
            opacity="0.9"
          />
        )}
      </svg>
    </>
  );
}

/* ---------- Hero Projecteur ---------- */

export function HeroProjecteur() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const reduced = usePrefersReducedMotion();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [visited, setVisited] = useState<string[]>([]);

  const activeAngle = useMemo(
    () => ANGLES.find((angle) => angle.id === activeId) ?? null,
    [activeId]
  );
  const score = projector.scoreStart + visited.length * STEP;
  const allVisited = visited.length === ANGLES.length;

  const reveal = (angle: (typeof ANGLES)[number]) => {
    setActiveId(angle.id);
    setVisited((prev) => (prev.includes(angle.id) ? prev : [...prev, angle.id]));
  };

  const revealAll = () => {
    setVisited(ANGLES.map((angle) => angle.id));
    setActiveId(ANGLES[0].id);
  };

  const reset = () => {
    setVisited([]);
    setActiveId(null);
  };

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-white/[0.06] bg-[#020B1D]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(920px 540px at 78% 20%, rgba(47,128,255,0.16), transparent 62%), radial-gradient(720px 460px at 6% 92%, rgba(242,181,68,0.11), transparent 65%), linear-gradient(180deg, #020B1D 0%, #04102A 58%, #020B1D 100%)",
        }}
      />
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 opacity-55" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 left-1/2 h-[26rem] w-[130vw] -translate-x-1/2 rounded-[100%] border-t border-[#FFD879]/15 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,154,60,0.13),transparent_58%)]"
      />

      <div className="relative z-10 mx-auto grid max-w-[1280px] items-center gap-12 px-6 py-10 md:px-10 md:py-14 lg:grid-cols-[0.94fr_1.06fr] lg:gap-10 lg:py-16">
        {/* Colonne éditoriale */}
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-[#F2B544]/30 bg-[#F2B544]/[0.06] px-3.5 py-1.5 mono-label text-[9.5px] text-[#FFD879] md:text-[10px]">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFD879] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#FFD879]" />
            </span>
            {hero.eyebrow}
          </p>

          <SplitText
            as="h1"
            text={hero.title}
            highlightWords={[...hero.highlightWords]}
            className="mt-6 text-[clamp(2.35rem,4.9vw,4.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white"
          />

          <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-[#B9C5E3] md:text-[17.5px]">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <GoldButton href={hero.primaryCta.href}>{hero.primaryCta.label}</GoldButton>
            <OutlineGoldButton href={hero.secondaryCta.href}>{hero.secondaryCta.label}</OutlineGoldButton>
          </div>

          <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13px] text-[#B9C5E3]/85">
            {hero.trustLine.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#F2B544]/50 bg-[#F2B544]/10">
                  <Check className="h-2.5 w-2.5 text-[#FFD879]" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Colonne Projecteur */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-[40px] bg-[radial-gradient(60%_55%_at_50%_45%,rgba(47,128,255,0.22),transparent_72%)] blur-2xl"
          />
          <div className="glass-card-gold relative z-10 p-4 md:p-5">
            {/* En-tête du panneau */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="mono-label text-[10px] text-[#F2B544]">{projector.kicker}</p>
                <p className="mt-1 text-[15px] font-semibold text-white md:text-base">{projector.title}</p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-[#B9C5E3]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2F80FF] shadow-[0_0_10px_#2F80FF]" aria-hidden="true" />
                {projector.status}
              </span>
            </div>

            {/* Scène */}
            <div className="relative mt-4 aspect-[14/11] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#030E24]">
              <ProjectorScene activeId={activeId} litCount={visited.length} uid={uid} />

              {/* Points interactifs */}
              {ANGLES.map((angle, index) => {
                const isActive = activeId === angle.id;
                const isVisited = visited.includes(angle.id);
                return (
                  <button
                    key={angle.id}
                    type="button"
                    onClick={() => reveal(angle)}
                    aria-pressed={isActive}
                    aria-label={`${index + 1}. ${angle.label}${isVisited ? " — éclairé" : " — angle mort non révélé"}`}
                    style={{ left: `${angle.x}%`, top: `${angle.y}%` }}
                    className={cn(
                      "absolute z-20 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border text-[11px] font-bold transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] focus-visible:ring-offset-2 focus-visible:ring-offset-[#04102A]",
                      isActive
                        ? "scale-110 border-[#FFD879] bg-[#FFD879] text-[#020B1D] shadow-[0_0_24px_rgba(255,216,121,0.65)]"
                        : isVisited
                          ? "border-[#F2B544]/70 bg-[#F2B544]/20 text-[#FFD879] hover:scale-110"
                          : "animate-pulse border-[#FF5A5F]/80 bg-[#2A0B10] text-[#FF9BA0] hover:scale-110 hover:border-[#FFD879] hover:text-[#FFD879]"
                    )}
                  >
                    {isVisited && !isActive ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      index + 1
                    )}
                  </button>
                );
              })}

              {/* HUD indice */}
              <div className="pointer-events-none absolute bottom-3 left-3 z-20 rounded-xl border border-white/10 bg-[#020B1D]/75 px-3 py-2 backdrop-blur-md">
                <p className="mono-label text-[8.5px] text-[#B9C5E3]/65">{projector.scoreLabel}</p>
                <p className="mt-0.5 flex items-baseline gap-1 leading-none">
                  <span className="text-[22px] font-bold text-white">
                    <AnimatedScore value={score} reduced={reduced} />
                  </span>
                  <span className="text-[11px] text-[#B9C5E3]/60">{projector.scoreUnit}</span>
                </p>
              </div>
              <div className="pointer-events-none absolute bottom-3 right-3 z-20 rounded-full border border-white/10 bg-[#020B1D]/75 px-3 py-1.5 text-[11px] text-[#B9C5E3] backdrop-blur-md">
                {visited.length}/{ANGLES.length} éclairés
              </div>
            </div>

            {/* Détail de l'angle mort actif */}
            <div className="mt-3 min-h-[118px] rounded-2xl border border-white/10 bg-[#03102A]/80 p-3.5 md:p-4">
              <AnimatePresence mode="wait" initial={false}>
                {activeAngle ? (
                  <motion.div
                    key={activeAngle.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: reduced ? 0 : 0.22 }}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-[13.5px] font-semibold text-white">
                        {activeAngle.label}
                      </p>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#FF5A5F]/35 bg-[#FF5A5F]/10 px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-wider text-[#FF9BA0]">
                        <ShieldAlert className="h-3 w-3" aria-hidden="true" />
                        Critique
                      </span>
                    </div>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#B9C5E3]">
                      {activeAngle.description}
                    </p>
                    <p className="mt-2 flex items-start gap-1.5 text-[12px] leading-relaxed text-[#FFD879]">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{activeAngle.fix}</span>
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="hint"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduced ? 0 : 0.2 }}
                    className="flex h-full min-h-[86px] flex-col items-center justify-center text-center"
                  >
                    <p className="text-[12.5px] leading-relaxed text-[#B9C5E3]/80">
                      {projector.hint}
                    </p>
                    <button
                      type="button"
                      onClick={revealAll}
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[#F2B544]/45 bg-[#F2B544]/10 px-3.5 py-1.5 text-[12px] font-medium text-[#FFD879] transition-colors hover:bg-[#F2B544]/20 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]"
                    >
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      {projector.allLit}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Progression */}
            <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
              {ANGLES.map((angle) => (
                <span
                  key={angle.id}
                  className={cn(
                    "h-1.5 flex-1 rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    visited.includes(angle.id)
                      ? "bg-gradient-to-r from-[#FFD879] to-[#F2B544]"
                      : "bg-white/10"
                  )}
                />
              ))}
            </div>

            {allVisited && (
              <p className="mt-3 rounded-xl border border-[#F2B544]/30 bg-[#F2B544]/[0.08] px-3.5 py-2.5 text-[12px] leading-relaxed text-[#FFE296]">
                Les cinq angles morts sont éclairés — indice {projector.scoreEnd}
                {projector.scoreUnit} sur ce scénario d&apos;exemple. Un diagnostic réel part de votre infrastructure.
              </p>
            )}

            {/* Liste équivalente accessible */}
            <div className="mt-4">
              <p className="mono-label text-[9px] text-[#B9C5E3]/50">
                Angles morts observés (liste cliquable)
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {ANGLES.map((angle, index) => {
                  const isActive = activeId === angle.id;
                  const isVisited = visited.includes(angle.id);
                  return (
                    <li key={angle.id}>
                      <button
                        type="button"
                        onClick={() => reveal(angle)}
                        aria-pressed={isActive}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]",
                          isActive
                            ? "border-[#FFD879]/80 bg-[#FFD879]/15 text-[#FFE296]"
                            : isVisited
                              ? "border-[#F2B544]/35 bg-[#F2B544]/[0.06] text-[#FFD879]"
                              : "border-white/10 bg-white/[0.03] text-[#B9C5E3] hover:border-[#FFD879]/40 hover:text-white"
                        )}
                      >
                        <span className="font-mono text-[9.5px] opacity-70" aria-hidden="true">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {angle.label}
                        {isVisited && <Check className="h-3 w-3" aria-hidden="true" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Actions */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={revealAll}
                disabled={allVisited}
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#FFD879] transition-colors hover:text-white disabled:cursor-default disabled:opacity-40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] rounded-md px-1 py-1"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {projector.allLit}
              </button>
              <button
                type="button"
                onClick={reset}
                disabled={visited.length === 0}
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#B9C5E3]/75 transition-colors hover:text-white disabled:cursor-default disabled:opacity-40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] rounded-md px-1 py-1"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {projector.reset}
              </button>
            </div>

            <p className="mt-3 text-[10.5px] leading-relaxed text-[#B9C5E3]/50">
              {projector.footnote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
