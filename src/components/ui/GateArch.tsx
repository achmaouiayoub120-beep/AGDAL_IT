/**
 * « La porte » — motif signature AGDAL IT (vague 2).
 * Arc géométrique marocain contemporain dessiné pour le projet :
 * double arc outrepassé, clé de voûte en losange, seuil en trois marches.
 * Un seul geste audacieux ; le reste du site reste calme.
 * Couleurs via tokens : fonctionne en Forteresse (sombre) et Ivoire (clair).
 */
export function GateArch({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 520"
      role="img"
      aria-label="Arc géométrique, seuil de la forteresse AGDAL"
      className={`gate-arch ${className}`}
      fill="none"
    >
      {/* Halo du seuil */}
      <ellipse cx="210" cy="470" rx="180" ry="26" className="gate-halo" />
      {/* Arc extérieur — se trace en lumière dorée à l'entrée (vague 4) */}
      <path
        className="gate-line gate-line-outer gate-draw"
        pathLength={1}
        d="M60 470 V250 C60 150 120 78 210 52 C300 78 360 150 360 250 V470"
      />
      {/* Arc intérieur */}
      <path
        className="gate-line gate-line-inner gate-draw gate-draw-late"
        pathLength={1}
        d="M96 470 V258 C96 176 142 116 210 94 C278 116 324 176 324 258 V470"
      />
      {/* Losanges zellige originaux, le long de l'arc intérieur */}
      <g className="gate-zellige" aria-hidden="true">
        <path d="M118 210 l7 10 -7 10 -7 -10 Z" />
        <path d="M152 140 l7 10 -7 10 -7 -10 Z" />
        <path d="M210 108 l7 10 -7 10 -7 -10 Z" />
        <path d="M268 140 l7 10 -7 10 -7 -10 Z" />
        <path d="M302 210 l7 10 -7 10 -7 -10 Z" />
      </g>
      {/* Battants ouverts */}
      <path className="gate-door gate-door-left" d="M96 470 V258 L150 292 V470 Z" />
      <path className="gate-door gate-door-right" d="M324 470 V258 L270 292 V470 Z" />
      {/* Lumière du passage */}
      <path className="gate-light" d="M150 470 V292 L210 262 L270 292 V470 Z" />
      {/* Clé de voûte */}
      <path className="gate-keystone" d="M210 34 L228 58 L210 82 L192 58 Z" />
      {/* Seuil : trois marches */}
      <path className="gate-step" d="M40 470 H380" />
      <path className="gate-step" d="M64 492 H356" />
      <path className="gate-step" d="M92 512 H328" />
    </svg>
  );
}

/** Petit arc de franchissement entre sections — discret, structurel. */
export function GateDivider() {
  return (
    <div aria-hidden="true" className="gate-divider">
      <span className="gate-divider-line" />
      <svg viewBox="0 0 48 40" className="gate-divider-arch" fill="none">
        <path d="M6 38 V20 C6 10 14 4 24 2 C34 4 42 10 42 20 V38" />
        <path d="M14 38 V21 C14 14 18 9 24 8 C30 9 34 14 34 21 V38" />
      </svg>
      <span className="gate-divider-line" />
    </div>
  );
}
