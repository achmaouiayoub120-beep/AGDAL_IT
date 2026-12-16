export default function PortalLoadingSkeleton() {
  return (
    <div className="min-h-screen bg-[#000C1F] flex">
      {/* Sidebar skeleton */}
      <div className="hidden lg:flex w-[250px] bg-[#010E23] border-r border-[#D6A849]/20 p-4 flex-col gap-4 shrink-0">
        <div className="h-10 w-36 rounded-xl bg-white/10 animate-pulse" />
        <div className="space-y-2 pt-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-9 w-full rounded-full bg-white/5 animate-pulse" />
          ))}
        </div>
      </div>

      {/* Main skeleton */}
      <div className="flex-1 p-6 space-y-5">
        <div className="h-12 rounded-2xl bg-white/5 animate-pulse" />
        <div className="h-48 rounded-2xl bg-white/5 border border-[#D6A849]/15 animate-pulse" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-20 rounded-[22px] bg-white/5 animate-pulse" />
          ))}
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
          <div className="xl:col-span-5 h-60 rounded-[22px] bg-white/5 animate-pulse" />
          <div className="xl:col-span-7 h-60 rounded-[22px] bg-white/5 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
