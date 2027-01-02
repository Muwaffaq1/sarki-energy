"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";
import styles from "./FeaturedWork.module.css";

/**
 * Previous / next for a scroll-snap track. Aims at a slide, not a distance, so quick repeat clicks add up instead of
 * landing between slides. Each arrow dims at its end of the track.
 */
export function SlideControls({ target }: { target: string }) {
  const [ends, setEnds] = useState({ start: true, end: false });
  const aim = useRef<number | null>(null);

  useEffect(() => {
    const track = document.getElementById(target);
    if (!track) return;
    const read = () => {
      const start = track.scrollLeft <= 2;
      const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      setEnds((cur) => (cur.start === start && cur.end === end ? cur : { start, end }));
    };
    const settled = () => { aim.current = null; read(); };
    const observer = new ResizeObserver(read);
    observer.observe(track);
    track.addEventListener("scroll", read, { passive: true });
    track.addEventListener("scrollend", settled);
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", read);
      track.removeEventListener("scrollend", settled);
    };
  }, [target]);

  const go = (dir: 1 | -1) => {
    const track = document.getElementById(target);
    const slide = track?.firstElementChild as HTMLElement | null;
    if (!track || !slide || (dir === 1 ? ends.end : ends.start)) return;
    const step = slide.offsetWidth + (parseFloat(getComputedStyle(track).columnGap) || 0);
    const last = Math.ceil((track.scrollWidth - track.clientWidth) / step);
    const from = aim.current ?? Math.round(track.scrollLeft / step);
    aim.current = Math.min(last, Math.max(0, from + dir));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: aim.current * step, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className={styles.controls}>
      <button type="button" onClick={() => go(-1)} aria-label="Previous project" aria-controls={target} aria-disabled={ends.start}><ArrowLeft size={18} aria-hidden="true" /></button>
      <button type="button" onClick={() => go(1)} aria-label="Next project" aria-controls={target} aria-disabled={ends.end}><ArrowRight size={18} aria-hidden="true" /></button>
    </div>
  );
}
