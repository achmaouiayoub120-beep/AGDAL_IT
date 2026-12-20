import Link from "next/link";
import { SOURCES } from "@/content/sources";

export function SourceLink({ id }: { id: string }) {
  const source = SOURCES.find((item) => item.id === id);
  if (!source) return null;

  return (
    <Link
      href="/chiffres-cles#sources"
      className="inline-flex items-center align-middle ml-1 rounded-full border border-[#F2B544]/45 bg-[#F2B544]/10 px-1.5 py-0.5 mono-label text-[9px] !tracking-[0.08em] text-[#FFD879] hover:bg-[#F2B544]/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]"
      title={`${source.title} — ${source.publisher}, ${source.year}`}
    >
      {id}
    </Link>
  );
}
