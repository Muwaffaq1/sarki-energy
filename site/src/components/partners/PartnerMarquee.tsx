import type { CSSProperties } from "react";
import { partners } from "@/content/partners";
import styles from "./PartnerMarquee.module.css";

type Partner = (typeof partners)[number];

// Equal area, not equal height, so wide wordmarks and tall lockups look the same size. Units are px at scale 1.
const AREA = 7200;

function Mark({ partner }: { partner: Partner }) {
  const width = Math.sqrt(AREA * partner.mark.ratio);
  const style = { "--w": width.toFixed(1), "--ratio": partner.mark.ratio, "--src": `url("${partner.mark.src}")` } as CSSProperties;
  return <span className={styles.mark} style={style} />;
}

/** A small label over partner logos in one colour, drifting in one row inside whatever width it is given (the hero).
 * Stands still, one of each, under reduced motion. */
export function PartnerMarquee({ className = "" }: { className?: string }) {
  return (
    <div id="partners" className={className}>
      <p id="partners-label" className={styles.label}>Companies we work with</p>
      <ul className="visually-hidden" aria-labelledby="partners-label">
        {partners.map((p) => <li key={p.name}>{p.name}</li>)}
      </ul>

      <div className={styles.rows} aria-hidden="true">
        <div className={styles.row}>
          {/* Two identical halves: moving by exactly one half loops without a seam. Each half repeats to outrun the widest hero. */}
          {[0, 1].map((h) => (
            <div key={h} className={styles.half} data-copy={h > 0 || undefined}>
              {[0, 1, 2].map((n) => (
                <div key={n} className={styles.set} data-copy={n > 0 || undefined}>
                  {partners.map((p) => <Mark key={p.name} partner={p} />)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
