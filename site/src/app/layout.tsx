import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Annotator } from "@/components/dev/Annotator";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { CartProvider } from "@/components/store/CartProvider";
import { site } from "@/content/site";
import "./globals.css";

// One variable family for the whole site: normal width for text, 62% width for headlines (the display styles).
const archivo = Archivo({ subsets: ["latin", "latin-ext"], axes: ["wdth"], display: "swap", variable: "--font-archivo" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s · Sarki Energy" },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: site.locale,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" data-scroll-behavior="smooth" className={archivo.variable}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <CartProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
          <WhatsAppButton />
        </CartProvider>
        {/* Click-to-note design annotations, dev server only */}
        {process.env.NODE_ENV === "development" && <Annotator />}
      </body>
    </html>
  );
}
