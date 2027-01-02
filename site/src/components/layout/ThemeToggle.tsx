"use client";

import { useEffect } from "react";
import { Moon, Sun } from "@/components/ui/icons";
import { THEME_KEY, themeColor, type Theme } from "@/lib/theme";
import styles from "./ThemeToggle.module.css";

const current = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

function paintBrowserBar(theme: Theme) {
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => { m.content = themeColor[theme]; });
}

function apply(theme: Theme) {
  const root = document.documentElement;
  // Every colour changes at once; without this each element's own hover transition would smear the switch.
  root.classList.add("theme-switching");
  root.dataset.theme = theme;
  paintBrowserBar(theme);
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
}

/** Switches light and dark and remembers the choice. Both labels are in the page and CSS shows the right one, so it is
 *  correct from the first paint. */
export function ThemeToggle({ className = "", iconSize = 16 }: { className?: string; iconSize?: number }) {
  useEffect(() => {
    // Keep other open tabs in step.
    const onStorage = (e: StorageEvent) => { if (e.key === THEME_KEY) apply(e.newValue === "light" ? "light" : "dark"); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function toggle() {
    const next: Theme = current() === "light" ? "dark" : "light";
    apply(next);
    try { localStorage.setItem(THEME_KEY, next); } catch {}
  }

  return (
    <button type="button" className={className} onClick={toggle}>
      <span className={styles.toLight}>Light mode<Sun size={iconSize} aria-hidden="true" /></span>
      <span className={styles.toDark}>Dark mode<Moon size={iconSize} aria-hidden="true" /></span>
    </button>
  );
}
