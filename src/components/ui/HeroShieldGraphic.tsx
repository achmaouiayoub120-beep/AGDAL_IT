import Image from "next/image";

export function HeroShieldGraphic() {
  return (
    <div className="relative w-[320px] h-[320px] md:w-[410px] md:h-[410px] flex items-center justify-center select-none pointer-events-none">
      {/* Multi-layer electric blue + cyan volumetric aura */}
      <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(0,183,255,0.45)_0%,rgba(22,139,255,0.22)_46%,transparent_72%)] blur-2xl" />

      {/* Concentric orbital light rings & translucent holographic shield frame */}
      <svg
        viewBox="0 0 440 440"
        className="absolute inset-0 w-full h-full"
        fill="none"
      >
        <defs>
          <linearGradient id="orbitGoldCyan" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5BB8FF" stopOpacity="0.1" />
            <stop offset="45%" stopColor="#00D4FF" stopOpacity="0.95" />
            <stop offset="80%" stopColor="#FFD879" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#D9932A" stopOpacity="0.18" />
          </linearGradient>
          <linearGradient id="orbitCyan" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A6ECFF" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#168BFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#168BFF" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="shieldEdge" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#D6F7FF" />
            <stop offset="45%" stopColor="#35B8FF" />
            <stop offset="100%" stopColor="#8DE3FF" />
          </linearGradient>
          <radialGradient id="shieldGlass" cx="50%" cy="42%" r="55%">
            <stop offset="0%" stopColor="#1C8DFF" stopOpacity="0.28" />
            <stop offset="70%" stopColor="#0A3A7E" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#04193B" stopOpacity="0.48" />
          </radialGradient>
        </defs>

        {/* Outer orbital light rings */}
        <ellipse
          cx="208"
          cy="236"
          rx="202"
          ry="62"
          transform="rotate(-11 208 236)"
          stroke="url(#orbitGoldCyan)"
          strokeWidth="1.8"
          opacity="0.9"
        />
        <ellipse
          cx="222"
          cy="226"
          rx="184"
          ry="50"
          transform="rotate(9 222 226)"
          stroke="url(#orbitCyan)"
          strokeWidth="1.2"
          strokeDasharray="4 6"
          opacity="0.75"
        />
        <ellipse
          cx="215"
          cy="242"
          rx="156"
          ry="36"
          transform="rotate(-4 215 242)"
          stroke="#FFD879"
          strokeOpacity="0.55"
          strokeWidth="1.1"
        />

        {/* Stardust orbital particles */}
        <circle cx="42" cy="218" r="3.4" fill="#5BB8FF" />
        <circle cx="78" cy="176" r="2" fill="#A6ECFF" opacity="0.85" />
        <circle cx="388" cy="212" r="3.8" fill="#FFD879" />
        <circle cx="362" cy="166" r="2.2" fill="#5BB8FF" opacity="0.85" />
        <circle cx="122" cy="274" r="2.6" fill="#00D4FF" />
        <circle cx="318" cy="284" r="2.4" fill="#FFD879" opacity="0.9" />

        {/* Translucent glowing holographic shield frame */}
        <path
          d="M220 34 L84 82 L84 204 C84 294 143 358 220 392 C297 358 356 294 356 204 L356 82 Z"
          fill="url(#shieldGlass)"
          stroke="url(#shieldEdge)"
          strokeWidth="3.5"
        />
        <path
          d="M220 52 L102 95 L102 202 C102 280 153 336 220 366 C287 336 338 280 338 202 L338 95 Z"
          fill="rgba(16, 86, 178, 0.16)"
          stroke="rgba(178, 240, 255, 0.78)"
          strokeWidth="1.5"
        />
      </svg>

      {/* Official AGDAL IT emblem centered inside */}
      <div className="relative z-10 animate-shield-pulse w-[158px] h-[198px] md:w-[186px] md:h-[234px] flex items-center justify-center">
        <Image
          src="/assets/shield-official.png"
          alt="Bouclier cybersécurité AGDAL IT"
          fill
          className="object-contain drop-shadow-[0_0_28px_rgba(0,194,255,0.8)]"
          priority
        />
      </div>
    </div>
  );
}
