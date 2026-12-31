import Image from "next/image";
import styles from "./ServiceCards.module.css";

/** What a business line offers, one photo each: photo, title, one or two lines. */
export function ServiceCards({ items }: { items: { title: string; text: string; image: string }[] }) {
  return (
    <ul className={styles.grid}>
      {items.map((s) => (
        <li key={s.title} className={styles.item}>
          <div className={styles.media} data-settle>
            <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" />
          </div>
          <h3 className="heading-4">{s.title}</h3>
          <p className={styles.text}>{s.text}</p>
        </li>
      ))}
    </ul>
  );
}
