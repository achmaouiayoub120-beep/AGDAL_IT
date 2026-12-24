/**
 * Carrousel de technologies — défilement continu (marquee CSS, transform
 * uniquement), logos couleur officiels sur cartes ivoire dans les 2 thèmes.
 * Les logos identifient les technologies étudiées ou envisagées ; aucun
 * partenariat ni certification éditeur n'est revendiqué (voir disclaimer
 * affiché à côté du carrousel). Pause au survol et au focus ; en
 * prefers-reduced-motion, défilement manuel horizontal.
 */
import Image from "next/image";

export interface TechItem {
  name: string;
  category: string;
  logo: string;
}

export const TECHNOLOGIES: TechItem[] = [
  { name: "Microsoft", category: "Cloud & collaboration", logo: "/logos/tech/microsoft.svg" },
  { name: "Microsoft Azure", category: "Cloud", logo: "/logos/tech/microsoft-azure.svg" },
  { name: "AWS", category: "Cloud", logo: "/logos/tech/amazon-web-services.svg" },
  { name: "Google Cloud", category: "Cloud", logo: "/logos/tech/google-cloud.svg" },
  { name: "OVHcloud", category: "Cloud & hébergement", logo: "/logos/tech/ovhcloud.svg" },
  { name: "Fortinet", category: "Sécurité périmétrique", logo: "/logos/tech/fortinet.svg" },
  { name: "Palo Alto Networks", category: "Sécurité", logo: "/logos/tech/palo-alto-networks.svg" },
  { name: "Check Point", category: "Sécurité", logo: "/logos/tech/checkpoint.svg" },
  { name: "Sophos", category: "Protection des postes", logo: "/logos/tech/sophos.svg" },
  { name: "CrowdStrike", category: "Détection & réponse", logo: "/logos/tech/crowdstrike.svg" },
  { name: "Cloudflare", category: "Réseau & protection web", logo: "/logos/tech/cloudflare.svg" },
  { name: "Cisco", category: "Réseau", logo: "/logos/tech/cisco.svg" },
  { name: "VMware", category: "Virtualisation", logo: "/logos/tech/vmware.svg" },
  { name: "Proxmox", category: "Virtualisation", logo: "/logos/tech/proxmox.svg" },
  { name: "Docker", category: "Conteneurs", logo: "/logos/tech/docker.svg" },
  { name: "Kubernetes", category: "Conteneurs", logo: "/logos/tech/kubernetes.svg" },
  { name: "Linux", category: "Systèmes", logo: "/logos/tech/linux.svg" },
  { name: "Red Hat", category: "Systèmes", logo: "/logos/tech/redhat.svg" },
  { name: "PostgreSQL", category: "Bases de données", logo: "/logos/tech/postgresql.svg" },
  { name: "Oracle", category: "Bases de données & Cloud", logo: "/logos/tech/oracle.svg" },
];

function TechCard({ tech, hidden = false, eager = false }: { tech: TechItem; hidden?: boolean; eager?: boolean }) {
  return (
    <li className="tech-card" aria-hidden={hidden || undefined}>
      <span className="tech-logo">
        <Image
          src={tech.logo}
          alt={hidden ? "" : `Logo ${tech.name}`}
          width={120}
          height={44}
          className="tech-logo-img"
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </span>
      <span className="tech-name">{tech.name}</span>
      <span className="tech-category">{tech.category}</span>
    </li>
  );
}

function TechRow({ items, reverse = false }: { items: TechItem[]; reverse?: boolean }) {
  return (
    <div
      className="tech-marquee"
      tabIndex={0}
      aria-label="Technologies étudiées ou envisagées, défilement continu"
    >
      <ul className={`tech-track${reverse ? " tech-track--reverse" : ""}`}>
        {items.map((tech, index) => (
          <TechCard key={tech.name} tech={tech} eager={index < 4} />
        ))}
        {items.map((tech) => (
          <TechCard key={`dup-${tech.name}`} tech={tech} hidden />
        ))}
      </ul>
    </div>
  );
}

/** Version complète (page Expertises) : deux rangées en sens opposés. */
export function TechCarousel() {
  const half = Math.ceil(TECHNOLOGIES.length / 2);
  return (
    <div className="tech-carousel">
      <TechRow items={TECHNOLOGIES.slice(0, half)} />
      <TechRow items={TECHNOLOGIES.slice(half)} reverse />
    </div>
  );
}

/** Bandeau discret (accueil) : une seule rangée. */
export function TechBand() {
  return (
    <div className="tech-carousel tech-carousel--band">
      <TechRow items={TECHNOLOGIES} />
    </div>
  );
}
