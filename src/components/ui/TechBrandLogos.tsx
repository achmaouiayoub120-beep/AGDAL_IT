import React from "react";

/**
 * Logos vectoriels épurés des technologies de référence (affichés à titre purement indicatif).
 */
export function TechBrandLogo({ name }: { name: string }) {
  const key = name.toLowerCase();

  if (key.includes("azure")) {
    return (
      <span className="inline-flex items-center gap-2 text-white/90 hover:text-[#FFD879] transition-colors duration-300">
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0" aria-hidden="true">
          <rect x="2" y="2" width="9" height="9" />
          <rect x="13" y="2" width="9" height="9" />
          <rect x="2" y="13" width="9" height="9" />
          <rect x="13" y="13" width="9" height="9" />
        </svg>
        <span className="text-[13px] leading-tight font-semibold text-left">
          Microsoft
          <br />
          <span className="font-normal text-white/80">Azure</span>
        </span>
      </span>
    );
  }

  if (key === "aws") {
    return (
      <span className="inline-flex flex-col items-center text-white/90 hover:text-[#FFD879] transition-colors duration-300">
        <span className="text-[17px] font-bold tracking-tight leading-none">aws</span>
        <svg viewBox="0 0 42 10" className="w-9 h-2.5 mt-0.5 fill-none stroke-current" aria-hidden="true">
          <path d="M2 2 Q20 10 38 3" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M35 1 L39 3 L37 7" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    );
  }

  if (key === "vmware") {
    return (
      <span className="text-[16px] font-semibold tracking-tight text-white/90 hover:text-[#FFD879] transition-colors duration-300">
        vmware
      </span>
    );
  }

  if (key === "docker") {
    return (
      <span className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#FFD879] transition-colors duration-300">
        <svg viewBox="0 0 28 20" className="w-6 h-4 fill-current shrink-0" aria-hidden="true">
          <rect x="7" y="4" width="3.5" height="3" rx="0.4" />
          <rect x="11.5" y="4" width="3.5" height="3" rx="0.4" />
          <rect x="7" y="8" width="3.5" height="3" rx="0.4" />
          <rect x="11.5" y="8" width="3.5" height="3" rx="0.4" />
          <rect x="16" y="8" width="3.5" height="3" rx="0.4" />
          <path d="M2 12.2 H24 C24 16.5 19.5 19 13 19 C6.5 19 2 16 2 12.2 Z" />
          <path d="M23.5 11.5 C25 10.5 26 9 25.5 7.5 C24 8 23.2 9.5 23 11.5 Z" />
        </svg>
        <span className="text-[15px] font-semibold tracking-tight">docker</span>
      </span>
    );
  }

  if (key === "linux") {
    return (
      <span className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#FFD879] transition-colors duration-300">
        <span className="text-[15px] font-semibold">Linux</span>
        <svg viewBox="0 0 20 22" className="w-4 h-4 fill-current shrink-0" aria-hidden="true">
          <path d="M10 2 C7.5 2 6 4.2 6 7 C6 8.6 5.2 10.5 4.2 12.5 C3.4 14 4.2 16.5 6 17.5 L5.5 19.5 H9 L10 18.5 L11 19.5 H14.5 L14 17.5 C15.8 16.5 16.6 14 15.8 12.5 C14.8 10.5 14 8.6 14 7 C14 4.2 12.5 2 10 2 Z" />
        </svg>
      </span>
    );
  }

  if (key === "fortinet") {
    return (
      <span className="text-[13.5px] font-bold tracking-[0.14em] text-white/90 hover:text-[#FFD879] transition-colors duration-300">
        FORTINET
      </span>
    );
  }

  if (key === "cisco") {
    return (
      <span className="inline-flex flex-col items-center text-white/90 hover:text-[#FFD879] transition-colors duration-300">
        <svg viewBox="0 0 36 12" className="w-8 h-3 stroke-current fill-none mb-0.5" aria-hidden="true">
          <line x1="3" y1="6" x2="3" y2="10" strokeWidth="2" strokeLinecap="round" />
          <line x1="8" y1="3" x2="8" y2="10" strokeWidth="2" strokeLinecap="round" />
          <line x1="13" y1="1" x2="13" y2="10" strokeWidth="2" strokeLinecap="round" />
          <line x1="18" y1="4" x2="18" y2="10" strokeWidth="2" strokeLinecap="round" />
          <line x1="23" y1="1" x2="23" y2="10" strokeWidth="2" strokeLinecap="round" />
          <line x1="28" y1="3" x2="28" y2="10" strokeWidth="2" strokeLinecap="round" />
          <line x1="33" y1="6" x2="33" y2="10" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="text-[11px] font-bold tracking-[0.2em] leading-none">CISCO</span>
      </span>
    );
  }

  if (key.includes("palo")) {
    return (
      <span className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#FFD879] transition-colors duration-300">
        <svg viewBox="0 0 18 18" className="w-4 h-4 stroke-current fill-none shrink-0" aria-hidden="true">
          <path d="M3 13 L8 8 L6 6 L1 11 Z" fill="currentColor" stroke="none" />
          <path d="M8 15 L15 8 L12 5 L5 12 Z" fill="currentColor" stroke="none" />
        </svg>
        <span className="text-[13px] font-semibold tracking-tight leading-tight">
          paloalto
          <span className="block text-[8px] tracking-widest uppercase text-white/60">
            NETWORKS
          </span>
        </span>
      </span>
    );
  }

  return <span className="text-[14px] font-semibold text-white/90">{name}</span>;
}
