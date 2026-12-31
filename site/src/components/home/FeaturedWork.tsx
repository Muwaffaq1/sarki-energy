import Image from "next/image";
import Link from "next/link";
import { TextLink } from "@/components/ui/TextLink";
import { featuredWork, projects } from "@/content/home";
import { SlideControls } from "./SlideControls";
import styles from "./FeaturedWork.module.css";

/** Featured works: a slider of large project photos on charcoal (CSS scroll snap; arrows on pointer devices). */
export function FeaturedWork() {
  return (
    <section id="featured" className="section brand" aria-labelledby="featured-title">
      <div className="container">
        <div className={styles.head}>
          <h2 id="featured-title" className={`heading-1 ${styles.title}`}>Featured works</h2>
          <SlideControls target="featured-track" />
        </div>
        <ul id="featured-track" className={styles.track} aria-label="Projects">
          {projects.map((p) => (
            <li key={p.href} className={styles.slide}>
              <Link href={p.href} className={styles.card}>
                <div className={styles.media}>
                  <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 560px, 85vw" />
                </div>
                <div className={styles.caption}>
                  <h3 className={styles.name}>{p.title}</h3>
                  <span className={styles.location}>{p.location}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        {/* Below the slider, away from the arrows, so "go to all projects" never reads as a third arrow. */}
        <p className={styles.more}><TextLink href={featuredWork.link.href}>{featuredWork.link.label}</TextLink></p>
      </div>
    </section>
  );
}
