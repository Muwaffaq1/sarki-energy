"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./AudienceSwitch.module.css";

const sides = [
  { label: "Homes", href: "/homes", match: ["homes"] },
  { label: "Business", href: "/business-solutions", match: ["business-solutions", "business"] },
];

/** Homes / Business switch in the header. Two links, not tabs: each opens its own page, and the highlight slides to
 * the side you are on. One side is always filled so it reads as a switch: pages that belong to neither keep the side
 * visited last, starting with Homes. */
export function AudienceSwitch({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  const root = pathname.split("/")[1];
  const here = sides.findIndex((s) => s.match.includes(root));
  const [current, setCurrent] = useState(Math.max(here, 0));
  if (here !== -1 && here !== current) setCurrent(here);
  return (
    <nav className={styles.switch} aria-label="Homes or business" data-side={current}>
      {sides.map((s, i) => (
        <Link
          key={s.href}
          href={s.href}
          className={styles.side}
          data-current={i === current || undefined}
          aria-current={pathname === s.href ? "page" : undefined}
          onClick={onNavigate}
        >
          {s.label}
        </Link>
      ))}
    </nav>
  );
}
