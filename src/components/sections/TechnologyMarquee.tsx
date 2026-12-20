import type { CSSProperties } from "react";
import Image from "next/image";
import { Info } from "lucide-react";
import { SplitText } from "@/components/motion/SplitText";
import {
  TECHNOLOGY_TRACK_1,
  TECHNOLOGY_TRACK_2,
  type TechnologyLogo,
} from "@/content/technology-ecosystem";
import styles from "./TechnologyMarquee.module.css";

function LogoSequence({
  logos,
  repeat = false,
}: {
  logos: readonly TechnologyLogo[];
  repeat?: boolean;
}) {
  return (
    <div
      className={`${styles.sequence} ${repeat ? styles.sequenceRepeat : ""}`}
      aria-hidden={repeat || undefined}
      inert={repeat || undefined}
    >
      {logos.map((logo) => (
        <a
          key={logo.name}
          href={logo.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${logo.name} — site officiel (ouvre un nouvel onglet)`}
          tabIndex={repeat ? -1 : undefined}
          draggable={false}
          className={styles.logoLink}
        >
          <Image
            src={logo.src}
            alt={repeat ? "" : `Logo ${logo.name}`}
            width={logo.width}
            height={logo.height}
            unoptimized
            loading="eager"
            decoding="async"
            draggable={false}
            style={logo.scale ? ({ "--logo-scale": logo.scale } as CSSProperties) : undefined}
            className={`${styles.logoImg} ${logo.kind === "wordmark" ? styles.logoImgWordmark : ""}`}
          />
          <span className={styles.tooltip} aria-hidden="true">
            {logo.name}
          </span>
        </a>
      ))}
    </div>
  );
}

export function TechnologyMarquee() {
  return (
    <section
      id="ecosysteme-technologique"
      aria-labelledby="technology-ecosystem-title"
      className={styles.root}
    >
      <div className={styles.hairline} aria-hidden="true" />

      <div className={styles.header}>
        <div className={styles.eyebrowRow}>
          <span className={styles.eyebrowLine} aria-hidden="true" />
          <p className="mono-label inline-flex items-center gap-2.5 text-[#D6A849]">
            <span className={styles.pulseDot} aria-hidden="true" />
            Écosystème technologique
          </p>
          <span
            className={`${styles.eyebrowLine} ${styles.eyebrowLineRight}`}
            aria-hidden="true"
          />
        </div>

        <div id="technology-ecosystem-title">
          <SplitText
            as="h2"
            text="Un socle technologique de référence."
            highlightWords={["référence."]}
            className="display-section mt-4 font-bold text-white"
          />
        </div>

        <p className="mx-auto mt-4 max-w-2xl text-[14px] leading-relaxed text-[#B9C5E3] md:text-[15px]">
          Nous concevons, sécurisons et maintenons vos infrastructures avec des technologies
          éprouvées — choisies pour leur robustesse, pas pour le catalogue.
        </p>

        <div className={styles.badge}>
          <Info className="h-3.5 w-3.5 shrink-0 text-[#D6A849]" aria-hidden="true" />
          Références technologiques — aucun partenariat officiel implicite
        </div>
      </div>

      <div className={styles.tracks}>
        <div className={styles.trackRow}>
          <div className={styles.viewport}>
            <div className={`${styles.track} ${styles.trackA}`}>
              <LogoSequence logos={TECHNOLOGY_TRACK_1} />
              <LogoSequence logos={TECHNOLOGY_TRACK_1} repeat />
            </div>
          </div>
        </div>

        <div className={styles.trackRow}>
          <div className={styles.viewport}>
            <div className={`${styles.track} ${styles.trackB}`}>
              <LogoSequence logos={TECHNOLOGY_TRACK_2} />
              <LogoSequence logos={TECHNOLOGY_TRACK_2} repeat />
            </div>
          </div>
        </div>
      </div>

      <div className={styles.footer}>
        <p className="max-w-3xl text-[11px] leading-relaxed text-[#B9C5E3]/70">
          Les marques et logos cités appartiennent à leurs propriétaires respectifs. Leur présence
          illustre l&apos;écosystème technologique de référence d&apos;AGDAL IT : elle n&apos;implique
          ni partenariat, ni parrainage, ni certification, ni endorsement officiel. Les liens ouvrent
          les sites officiels des éditeurs dans un nouvel onglet.
        </p>
        <p className={`${styles.footerTag} mono-label`}>
          Technology Ecosystem · Non partenaires officiels
        </p>
      </div>
    </section>
  );
}
