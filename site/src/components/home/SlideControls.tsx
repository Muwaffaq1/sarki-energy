"use client";

import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import styles from "./FeaturedWork.module.css";

/** Previous / next for a scroll-snap track: scrolls by one slide width. */
export function SlideControls({ target }: { target: string }) {
  const go = (dir: 1 | -1) => {
    const track = document.getElementById(target);
    const slide = track?.firstElementChild as HTMLElement | null;
    if (!track || !slide) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: dir * (slide.offsetWidth + gap), behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <div className={styles.controls}>
      <button type="button" onClick={() => go(-1)} aria-label="Previous project" aria-controls={target}><ArrowLeft size={18} aria-hidden="true" /></button>
      <button type="button" onClick={() => go(1)} aria-label="Next project" aria-controls={target}><ArrowRight size={18} aria-hidden="true" /></button>
    </div>
  );
}
