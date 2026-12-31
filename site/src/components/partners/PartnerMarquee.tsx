"use client";

import { useState, type CSSProperties } from "react";
import { Pause, Play } from "@phosphor-icons/react";
import { TextLink } from "@/components/ui/TextLink";
import { partners } from "@/content/partners";
import styles from "./PartnerMarquee.module.css";

type Partner = (typeof partners)[number];

// Equal area, not equal height, so wide wordmarks and tall lockups look the same size. Units are px at scale 1.
const AREA = 7200;
const half = Math.ceil(partners.length / 2);
const rows = [partners.slice(0, half), partners.slice(half)];

function Mark({ partner }: { partner: Partner }) {
  const width = Math.sqrt(AREA * partner.mark.ratio);
  const style = { "--w": width.toFixed(1), "--ratio": partner.mark.ratio, "--src": `url("${partner.mark.src}")` } as CSSProperties;
  return <span className={styles.mark} style={style} />;
}

/** Partner logos in one colour, drifting in two opposite rows. Stands still, all ten in view, under reduced motion. */
export function PartnerMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section id="partners" className={`section brand ${styles.section}`} aria-labelledby="home-partners-title">
      <div className={`container ${styles.head}`}>
        <h2 id="home-partners-title" className={`heading-1 ${styles.title}`}>Our partners</h2>
        <button type="button" className={styles.toggle} onClick={() => setPaused(!paused)} aria-label={paused ? "Play the moving logos" : "Pause the moving logos"}>
          {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
        </button>
      </div>

      <ul className="visually-hidden">
        {partners.map((p) => <li key={p.name}>{p.name}</li>)}
      </ul>

      <div className={styles.rows} data-paused={paused} aria-hidden="true">
        {rows.map((row, r) => (
          <div key={r} className={styles.row}>
            {/* Two identical halves: moving by exactly one half loops without a seam. Each half repeats to outrun wide screens. */}
            {[0, 1].map((h) => (
              <div key={h} className={styles.half} data-copy={h > 0 || undefined}>
                {[0, 1, 2].map((n) => (
                  <div key={n} className={styles.set} data-copy={n > 0 || undefined}>
                    {row.map((p) => <Mark key={p.name} partner={p} />)}
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="container">
        <p className={styles.more}><TextLink href="/partners">Partner with us</TextLink></p>
      </div>
    </section>
  );
}
