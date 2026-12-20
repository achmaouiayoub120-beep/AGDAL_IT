import {
  DatabaseBackup,
  KeyRound,
  Network,
  ShieldCheck,
  Siren,
} from "lucide-react";
import { DawnShield } from "@/components/webgl/DawnShield";
import { HOME_V2 } from "@/content/home-v2";

const AXIS_ICONS = [DatabaseBackup, KeyRound, Network, Siren];

function scoreTone(score: number) {
  if (score >= 75) {
    return {
      text: "text-[#8FF0C0]",
      bar: "bg-gradient-to-r from-[#2ED47A] to-[#8FF0C0]",
      icon: "border-[#25B26B]/35 bg-[#25B26B]/10 text-[#8FF0C0]",
    };
  }
  if (score >= 50) {
    return {
      text: "text-[#FFD879]",
      bar: "bg-gradient-to-r from-[#F2B544] to-[#FFD879]",
      icon: "border-[#F2B544]/35 bg-[#F2B544]/10 text-[#FFD879]",
    };
  }
  return {
    text: "text-[#FF9E8A]",
    bar: "bg-gradient-to-r from-[#FF6B6B] to-[#FF9E8A]",
    icon: "border-[#FF8A7A]/35 bg-[#FF8A7A]/10 text-[#FF9E8A]",
  };
}

const SATELLITE_POSITIONS = [
  "left-0 top-[7%]",
  "right-0 top-[20%]",
  "left-[2%] bottom-[19%]",
  "right-[2%] bottom-[7%]",
];

export function HeroRadar() {
  const { radar } = HOME_V2.hero;

  return (
    <div className="relative mx-auto w-full max-w-[590px]">
      <div className="mb-5 flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#F2B544]/30 bg-[#061326]/65 px-3.5 py-1.5 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FFD879] shadow-[0_0_10px_#FFD879]" aria-hidden="true" />
          <span className="mono-label text-[10px] text-[#FFD879]">{radar.kicker}</span>
        </span>
        <span className="mono-label hidden text-[9.5px] text-[#B9C5E3]/55 sm:inline">
          {radar.caption}
        </span>
      </div>

      <div className="relative aspect-square w-full">
        {/* Structure orbitale */}
        <div
          aria-hidden="true"
          className="absolute inset-[1%] rounded-full border border-white/[0.055]"
        />
        <div
          aria-hidden="true"
          className="hero-orbit absolute inset-[5%] rounded-full border border-dashed border-[#F2B544]/20"
        />
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[2%] bottom-[2%] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/[0.08] to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute left-[2%] right-[2%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
        />

        {/* Bouclier WebGL + repli SVG */}
        <DawnShield className="absolute inset-[12%]" />

        {/* Indice central */}
        <div className="absolute left-1/2 top-1/2 z-10 flex aspect-square w-[43%] max-w-[214px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#F2B544]/35 bg-[#04102A]/80 text-center shadow-[0_0_70px_rgba(242,181,68,0.18),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl">
          <span className="mono-label px-5 text-[8.5px] leading-tight text-[#F2B544]">
            {radar.scoreLabel}
          </span>
          <span className="mt-1.5 flex items-baseline text-[clamp(2.6rem,5vw,4.1rem)] font-bold leading-none tracking-[-0.05em] text-white tabular-nums">
            {radar.score}
            <span className="ml-0.5 text-[0.34em] font-medium tracking-normal text-[#B9C5E3]/70">
              /100
            </span>
          </span>
          <span className="mt-2 max-w-[120px] px-2 text-[9px] leading-snug text-[#B9C5E3]/65">
            {radar.illustrativeLabel}
          </span>
        </div>

        {/* Axes orbitaux — desktop / tablette */}
        {radar.axes.map((axis, index) => {
          const Icon = AXIS_ICONS[index] ?? ShieldCheck;
          const tone = scoreTone(axis.score);
          return (
            <div
              key={axis.label}
              className={`absolute z-20 hidden w-[162px] items-center gap-2 rounded-2xl border border-white/12 bg-[#061326]/82 p-2.5 shadow-[0_14px_34px_rgba(0,4,16,0.45)] backdrop-blur-md md:flex ${SATELLITE_POSITIONS[index]}`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${tone.icon}`}
                aria-hidden="true"
              >
                <Icon className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1.5">
                  <span className="truncate text-[10px] font-medium text-[#E8EEF9]">
                    {axis.label}
                  </span>
                  <span className={`text-[10px] font-semibold tabular-nums ${tone.text}`}>
                    {axis.score}%
                  </span>
                </div>
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
                  <div
                    className={`h-full rounded-full ${tone.bar}`}
                    style={{ width: `${axis.score}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Axes — mobile */}
      <div className="mt-5 grid grid-cols-2 gap-2.5 md:hidden">
        {radar.axes.map((axis, index) => {
          const Icon = AXIS_ICONS[index] ?? ShieldCheck;
          const tone = scoreTone(axis.score);
          return (
            <div
              key={axis.label}
              className="rounded-2xl border border-white/10 bg-[#061326]/70 p-3 backdrop-blur-md"
            >
              <div className="flex items-center gap-2">
                <Icon className={`h-3.5 w-3.5 shrink-0 ${tone.text}`} aria-hidden="true" />
                <span className="text-[11.5px] font-medium text-white">{axis.label}</span>
                <span className={`ml-auto text-[11.5px] font-semibold tabular-nums ${tone.text}`}>
                  {axis.score}%
                </span>
              </div>
              <p className="mt-1.5 text-[10.5px] leading-snug text-[#B9C5E3]/65">
                {axis.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* Bandeau de synthèse */}
      <div className="relative mt-2 grid grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-[#061326]/72 backdrop-blur-xl md:mt-0">
        {radar.footer.map((item) => (
          <div
            key={item.label}
            className="border-l border-white/[0.07] px-3 py-3.5 text-center first:border-l-0 sm:px-4"
          >
            <p className="text-base font-semibold tracking-[-0.01em] text-white tabular-nums sm:text-lg">
              {item.value}
            </p>
            <p className="mt-0.5 text-[10px] leading-snug text-[#B9C5E3]/65">{item.label}</p>
          </div>
        ))}
      </div>

      <p className="mt-3 text-center text-[10.5px] leading-relaxed text-[#B9C5E3]/55">
        {radar.footnote}
      </p>
    </div>
  );
}
