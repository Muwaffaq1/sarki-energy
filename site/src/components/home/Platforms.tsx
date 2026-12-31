import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/Button";
import { appBand } from "@/content/home";
import styles from "./Platforms.module.css";

/** SarkiEnergy App on a compact lime band, with Sarki's own app screens. */
export function Platforms() {
  return (
    <section className={styles.app} aria-labelledby="app-title">
      <div className={`container ${styles.appInner}`}>
        <div className={styles.appCopy}>
          <p className={styles.product}>
            <span className="label-lg">{appBand.name}</span>
            <span className={styles.soon}>Coming soon</span>
          </p>
          <h2 id="app-title" className={`heading-1 ${styles.appTitle}`}>{appBand.title}</h2>
          <p className="body">{appBand.body}</p>
          <div className={styles.actions}>
            <Button href={appBand.primary.href} variant="primary" iconRight={<ArrowRight size={18} aria-hidden="true" />}>
              {appBand.primary.label}
            </Button>
          </div>
        </div>
        <div className={styles.media} data-settle>
          <Image src={appBand.image.src} alt={appBand.image.alt} fill sizes="(min-width: 1024px) 480px, 100vw" />
        </div>
      </div>
    </section>
  );
}
