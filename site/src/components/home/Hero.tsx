import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { PartnerMarquee } from "@/components/partners/PartnerMarquee";
import { hero } from "@/content/home";
import styles from "./Hero.module.css";

/** Home hero: a page-wide caps headline with a photo set into it, one line of intro with the partners beside it, then the full photo with nothing on
 * top of it. Homes / Business lives in the header (AudienceSwitch). */
export function Hero() {
  const [a, b, c, d] = hero.title;
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className="container">
        <div className={styles.measure}>
        <h1 id="hero-title" className={styles.title}>
          <span className={styles.line}>
            <span>{a} </span>
            <span>
              {b}{" "}
              <span className={styles.inset} aria-hidden="true">
                <Image src={hero.titleImage} alt="" fill sizes="320px" priority />
              </span>{" "}
            </span>
          </span>
          <span className={styles.line}>
            <span>{c} </span>
            <span>{d}</span>
          </span>
        </h1>
        </div>
        <div className={styles.intro}>
          <p className={styles.lead}>{hero.lead}</p>
          {/* The header carries this button on wide screens. */}
          <Button href="/quote" variant="accent" size="lg" className={styles.action}>Request a quote</Button>
          <PartnerMarquee className={styles.partners} />
        </div>
      </div>
      <div className={styles.photo} data-settle>
        <Image src={hero.image.src} alt={hero.image.alt} fill sizes="100vw" priority />
      </div>
    </section>
  );
}
