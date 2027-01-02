import styles from "./SoonTag.module.css";

/** Small "Soon" / "Coming soon" label for things people can't use yet. */
export function SoonTag({ children = "Soon" }: { children?: string }) {
  return <span className={styles.tag}>{children}</span>;
}
