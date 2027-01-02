"use client";

import { usePathname } from "next/navigation";
import { WhatsappLogo } from "@/components/ui/icons";
import { contact } from "@/content/home";
import styles from "./WhatsAppButton.module.css";

/** Floating WhatsApp chat. Fades and rises 8px once after the page settles; no pulse, no bounce. */
/** Pages where it would cover the task or the text. */
const HIDDEN = ["/quote", "/search", "/legal"];

export function WhatsAppButton() {
  const pathname = usePathname();
  if (HIDDEN.some((p) => pathname.startsWith(p))) return null;
  return (
    <a className={styles.button} href={contact.whatsappHref} aria-label="Chat with us on WhatsApp">
      <WhatsappLogo size={24} aria-hidden="true" />
    </a>
  );
}
