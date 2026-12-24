"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";
const STORAGE_KEY = "agdal-theme";
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}
function getServerSnapshot(): Theme {
  return "dark";
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Stockage indisponible : le choix reste valable pour la session.
    }
    listeners.forEach((listener) => listener());
  };

  const label =
    theme === "dark" ? "Passer au thème clair Ivoire" : "Passer au thème sombre Forteresse";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      aria-pressed={theme === "light"}
      title={label}
      className="theme-toggle inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F2B544]/55 bg-[#071529]/75 text-[#FFD879] transition-colors duration-300 hover:bg-[#F2B544]/14 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD879] cursor-pointer"
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5" aria-hidden="true" />
      ) : (
        <Moon className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
}
