import type { ReactNode } from "react";

/** Inner-page frame. The header, footer and WhatsApp button live in the root layout, so they persist between pages. */
export function PageShell({ children }: { children: ReactNode }) {
  return <main id="main">{children}</main>;
}
