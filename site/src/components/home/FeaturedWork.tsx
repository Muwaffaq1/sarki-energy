import Image from "next/image";
import Link from "next/link";
import { MapPin } from "@phosphor-icons/react/dist/ssr";
import { TextLink } from "@/components/ui/TextLink";
import { featuredWork, projects } from "@/content/home";
import { SlideControls } from "./SlideControls";
import styles from "./FeaturedWork.module.css";

/** Featured works: a compact slider of project cards (CSS scroll snap; arrows on pointer devices). */
export function FeaturedWork() {
  return (
    <section id="featured" className="section" aria-labelledby="featured-title">
      <div className="container">
        <div className={styles.head}>
          <h2 id="featured-title" className="heading-2">Featured works</h2>
          <div className={styles.headActions}>
            <TextLink href={featuredWork.link.href}>{featuredWork.link.label}</TextLink>
            <SlideControls target="featured-track" />
          </div>
        </div>
        <ul id="featured-track" className={styles.track} aria-label="Projects">
          {projects.map((p) => (
            <li key={p.href} className={styles.slide}>
              <Link href={p.href} className={styles.card}>
                <div className={styles.media}>
                  <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 400px, 80vw" />
                </div>
                <div className={styles.caption}>
                  <h3 className="heading-5">{p.title}</h3>
                  <span className={styles.location}><MapPin size={16} aria-hidden="true" />{p.location}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
