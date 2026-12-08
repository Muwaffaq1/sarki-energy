import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { hero } from "@/content/home";
import styles from "./Hero.module.css";

/** Home hero: one full-bleed photo under a forest-green scrim, headline with "for you." in lime, and the Homes / Business choice. */
export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.media} aria-hidden="true">
        <Image src={hero.image} alt="" fill sizes="100vw" priority className={styles.photo} />
        <div className={styles.scrim} />
      </div>

      <div className={`container ${styles.content}`}>
        <h1 id="hero-title" className={styles.title}>
          {hero.title} <span className={styles.accent}>{hero.titleAccent}</span>
        </h1>
        <p className={styles.lead}>{hero.lead}</p>
        <div className={styles.choice}>
          <p className={styles.question} id="hero-question">{hero.question}</p>
          <div className={styles.actions} role="group" aria-labelledby="hero-question">
            {hero.choices.map((c, i) => (
              <Button key={c.href} href={c.href} variant={i === 0 ? "accent" : "on-photo"} size="lg" iconLeft={<Icon name={c.icon} size={20} />}>
                {c.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
