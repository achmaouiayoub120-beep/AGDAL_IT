import { Info } from "lucide-react";

/**
 * Vague 1 — le bandeau de logos éditeurs est retiré : il contredisait le
 * Trust Center (« aucun logo d'éditeur affiché ») et suggérait des
 * partenariats inexistants. Remplacé par une mention texte honnête.
 */
const TECHNOLOGIES = [
  "Linux",
  "Windows Server",
  "Microsoft 365",
  "Google Workspace",
  "VMware",
  "Docker",
  "Fortinet",
  "Cisco",
  "OVHcloud",
  "AWS",
  "Azure",
  "Veeam",
];

export function TechnologyMarquee() {
  return (
    <section
      id="ecosysteme-technologique"
      aria-labelledby="technology-ecosystem-title"
      className="relative border-y border-white/[0.06] bg-[#020817] py-14 md:py-16"
    >
      <div className="mx-auto max-w-[1100px] px-6 text-center md:px-10">
        <p className="mono-label text-[#D6A849]">Écosystème technologique</p>
        <h2
          id="technology-ecosystem-title"
          className="mt-3 text-2xl font-bold text-white md:text-3xl"
        >
          Des technologies étudiées ou envisagées, sans partenariat revendiqué.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#B9C5E3]">
          Notre formation et nos travaux portent notamment sur les environnements
          ci-dessous. Leur citation ne constitue ni un partenariat, ni une
          certification, ni une recommandation d&apos;éditeur : aucun accord
          n&apos;est conclu à ce stade du projet en pré-création.
        </p>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-2.5" aria-label="Technologies étudiées ou envisagées">
          {TECHNOLOGIES.map((name) => (
            <li
              key={name}
              className="rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-[13px] font-medium text-[#D7E0F1]"
            >
              {name}
            </li>
          ))}
        </ul>
        <p className="mt-6 inline-flex items-center gap-2 text-xs text-[#B9C5E3]/75">
          <Info className="h-3.5 w-3.5 text-[#F2B544]" aria-hidden="true" />
          Les partenariats éventuels seront annoncés ici uniquement lorsqu&apos;ils seront signés.
        </p>
      </div>
    </section>
  );
}
