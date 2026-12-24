import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { DeferredWidgets } from "@/components/layout/DeferredWidgets";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <div className="min-h-screen flex flex-col bg-[var(--bg-0)] text-[var(--text)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 btn-gold px-4 py-2 text-sm"
        >
          Aller au contenu principal
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <DeferredWidgets />
      </div>
    </MotionProvider>
  );
}
