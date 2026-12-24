import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { AccessibilityMenu } from "@/components/motion/AccessibilityMenu";
import { AIWidget } from "@/components/widget/AIWidget";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <div className="min-h-screen flex flex-col bg-[#000814] text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 btn-gold px-4 py-2 text-sm"
        >
          Aller au contenu principal
        </a>
        <ScrollProgress />
        <Navbar />
        <main id="main-content" className="flex-1 pt-20">
          {children}
        </main>
        <Footer />
        <AccessibilityMenu />
        <AIWidget />
      </div>
    </MotionProvider>
  );
}
