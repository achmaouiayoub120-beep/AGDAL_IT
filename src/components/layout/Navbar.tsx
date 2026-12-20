"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Headphones } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SITE_CONFIG } from "@/content/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dropdownState, setDropdownState] = useState<{
    path: string;
    label: string;
  } | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);

  const openDropdown = dropdownState?.path === pathname ? dropdownState.label : null;
  const mobileOpen = mobileOpenPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownState(null);
        setMobileOpenPath(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        scrolled
          ? "bg-[#020B1D]/88 backdrop-blur-xl border-b border-[#D6A849]/25 shadow-[0_10px_36px_rgba(0,4,16,0.65)]"
          : "bg-gradient-to-b from-[#020B1D]/88 via-[#020B1D]/45 to-transparent"
      )}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-[84px] md:h-[92px] flex items-center justify-between gap-6">
        <BrandLogo size="md" />

        {/* Desktop Navigation */}
        <nav aria-label="Navigation principale" className="hidden xl:flex items-center gap-4 2xl:gap-6">
          {SITE_CONFIG.nav.map((item) => {
            const active = isActive(item.href);
            const hasDropdown = Boolean(item.dropdown?.length);

            if (!hasDropdown) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative py-2 text-[13.5px] 2xl:text-[14.5px] font-medium transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] rounded-md px-1",
                    active ? "text-[#F2B544]" : "text-white/90 hover:text-[#FFD879]"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute left-1 right-1 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#FFD879] to-[#D9932A] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-left",
                      active ? "scale-x-100" : "scale-x-0"
                    )}
                  />
                </Link>
              );
            }

            return (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setDropdownState({ path: pathname, label: item.label })}
                onMouseLeave={() => setDropdownState(null)}
                onFocus={() => setDropdownState({ path: pathname, label: item.label })}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                    setDropdownState(null);
                  }
                }}
              >
                <Link
                  href={item.href}
                  aria-expanded={openDropdown === item.label}
                  className={cn(
                    "relative py-2 inline-flex items-center gap-1.5 text-[13.5px] 2xl:text-[14.5px] font-medium transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] rounded-md px-1",
                    active ? "text-[#F2B544]" : "text-white/90 hover:text-[#FFD879]"
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={cn(
                      "w-3.5 h-3.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      openDropdown === item.label && "rotate-180"
                    )}
                  />
                  <span
                    className={cn(
                      "absolute left-1 right-1 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#FFD879] to-[#D9932A] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-left",
                      active ? "scale-x-100" : "scale-x-0"
                    )}
                  />
                </Link>

                {openDropdown === item.label && item.dropdown && (
                  <div className="absolute left-0 top-full pt-2 w-72 z-50">
                    <div className="glass-card p-2 border border-[#F2B544]/35 shadow-2xl">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block rounded-xl px-3.5 py-2.5 hover:bg-[#F2B544]/12 transition-colors duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]"
                        >
                          <div className="text-sm font-semibold text-white group-hover:text-[#FFD879]">
                            {sub.label}
                          </div>
                          <div className="text-xs text-[#B9C5E3] mt-0.5">
                            {sub.description}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right CTA + Animated Burger Toggle */}
        <div className="flex items-center gap-2.5">
          <Link
            href="/presentation"
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium text-white/85 hover:text-[#FFD879] transition-colors duration-300 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] whitespace-nowrap"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFD879] animate-pulse" aria-hidden="true" />
            Mode Jury
          </Link>
          <Link
            href="/espace-client/login"
            className="hidden sm:inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-[#F2B544]/75 bg-[#071529]/75 text-white text-[14px] font-medium hover:bg-[#F2B544]/14 hover:border-[#FFD879] active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[0_0_22px_rgba(242,181,68,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] group whitespace-nowrap"
          >
            <span className="w-5 h-5 rounded-full bg-[#F2B544]/15 flex items-center justify-center text-[#F2B544]">
              <Headphones className="w-3.5 h-3.5" />
            </span>
            <span>Espace Client</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#F2B544] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpenPath((prev) => (prev === pathname ? null : pathname))}
            className="xl:hidden w-11 h-11 rounded-xl border border-[#F2B544]/45 bg-[#081528]/85 flex flex-col items-center justify-center gap-1.5 text-white cursor-pointer active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879]"
          >
            <span
              className={cn(
                "w-5 h-[2px] rounded-full bg-[#FFD879] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center",
                mobileOpen && "translate-y-[4px] rotate-45"
              )}
            />
            <span
              className={cn(
                "w-5 h-[2px] rounded-full bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                mobileOpen && "opacity-0 scale-x-0"
              )}
            />
            <span
              className={cn(
                "w-5 h-[2px] rounded-full bg-[#FFD879] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center",
                mobileOpen && "-translate-y-[8px] -rotate-45"
              )}
            />
          </button>
        </div>
      </div>

      {/* Mobile Fullscreen Drawer with staggered entrance */}
      {mobileOpen && (
        <div className="xl:hidden fixed inset-x-0 top-[84px] md:top-[92px] bottom-0 bg-[#020B1D]/96 backdrop-blur-2xl border-t border-[#D6A849]/25 overflow-y-auto px-6 py-6 z-40">
          <nav className="flex flex-col gap-3">
            {SITE_CONFIG.nav.map((item, index) => (
              <div
                key={item.href}
                style={{
                  animation: `mobileNavEnter 450ms cubic-bezier(0.22,1,0.36,1) ${Math.min(index * 60, 360)}ms both`,
                }}
                className="border-b border-white/10 pb-3"
              >
                <Link
                  href={item.href}
                  className={cn(
                    "block py-2 text-lg font-semibold",
                    isActive(item.href) ? "text-[#F2B544]" : "text-white"
                  )}
                >
                  {item.label}
                </Link>
                {item.dropdown && (
                  <div className="pl-3 mt-1 flex flex-col gap-1.5">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        className="py-1.5 text-sm text-[#B9C5E3] hover:text-[#FFD879]"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/presentation"
              className="mt-3 py-2.5 px-5 text-center inline-flex items-center justify-center gap-2 rounded-full border border-[#F2B544]/55 text-sm font-medium text-[#FFD879]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFD879]" aria-hidden="true" />
              Mode Jury — Présentation
            </Link>
            <Link
              href="/espace-client/login"
              style={{
                animation: "mobileNavEnter 450ms cubic-bezier(0.22,1,0.36,1) 360ms both",
              }}
              className="btn-gold mt-2 py-3.5 px-6 text-center inline-flex items-center justify-center gap-2"
            >
              <span>Espace Client</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </nav>
          <style>{`@keyframes mobileNavEnter { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }`}</style>
        </div>
      )}
    </header>
  );
}
