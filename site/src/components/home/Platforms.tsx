import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/Button";
import { appBand } from "@/content/home";
import { Phone } from "./SEnergy";
import styles from "./Platforms.module.css";

/** SarkiEnergy App on a compact lime band, the phone cropped by the band's bottom edge. */
export function Platforms() {
  return (
    <section className={styles.app} aria-labelledby="app-title">
      <div className={`container ${styles.appInner}`}>
        <div className={styles.appCopy}>
          <p className={styles.product}>
            <span className="label-lg">{appBand.name}</span>
            <span className={styles.soon}>Coming soon</span>
          </p>
          <h2 id="app-title" className={`heading-2 ${styles.appTitle}`}>{appBand.title}</h2>
          <p className="body">{appBand.body}</p>
          <div className={styles.actions}>
            <Button href={appBand.primary.href} variant="primary" iconRight={<ArrowRight size={18} aria-hidden="true" />}>
              {appBand.primary.label}
            </Button>
          </div>
        </div>
        <div className={styles.stage}>
          <div className={styles.phoneScale}><Phone /></div>
        </div>
      </div>
    </section>
  );
}
