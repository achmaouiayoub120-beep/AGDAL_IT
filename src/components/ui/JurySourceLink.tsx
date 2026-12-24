import Link from "next/link";
import { JURY_SOURCES } from "@/content/jury-sources";

export function JurySourceLink({ id }: { id: string }) {
  const source = JURY_SOURCES.find((item) => item.id === id);
  if (!source) return null;

  return (
    <Link
      href={`/jury/sources#${id}`}
      className="ml-1 inline-flex items-center align-middle rounded-full border border-[#F2B544]/45 bg-[#F2B544]/10 px-1.5 py-0.5 mono-label text-[9px] !tracking-[0.08em] text-[#FFD879] transition-colors hover:bg-[#F2B544]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]"
      title={`${source.title} — ${source.publisher}, ${source.year}`}
    >
      {id}
    </Link>
  );
}
