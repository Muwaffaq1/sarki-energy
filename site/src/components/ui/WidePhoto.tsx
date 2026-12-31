import Image from "next/image";
import styles from "./WidePhoto.module.css";

/** One wide photo that opens a text-only section. */
export function WidePhoto({ src, alt }: { src: string; alt: string }) {
  return (
    <div className={styles.photo} data-settle>
      <Image src={src} alt={alt} fill sizes="(min-width: 1280px) 1280px, 100vw" />
    </div>
  );
}
