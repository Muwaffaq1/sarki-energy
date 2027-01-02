"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, CaretDown, List, MagnifyingGlass, X } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { CapabilityStatus } from "@/components/ui/Status";
import { SoonTag } from "@/components/ui/SoonTag";
import { ThemeToggle } from "./ThemeToggle";
import { storeOpen } from "@/content/store-status";
import { CartLink } from "@/components/store/CartLink";
import { contact } from "@/content/home";
import { AudienceSwitch } from "./AudienceSwitch";
import { menus, plainLinks, type Menu } from "@/content/navigation";
import styles from "./SiteHeader.module.css";

type MenuState = { open: string | null; shown: string | null; switching: boolean };

const HOVER_OPEN = 100; // ms of intent before a menu opens, so sweeping past the nav opens nothing
const HOVER_CLOSE = 220; // ms of grace after the pointer leaves the header

/** The menu a page belongs to, so the nav shows where you are. */
const SECTION: Record<string, string> = {
  "/sustainability": "about", "/careers": "about", "/partners": "about",
  "/services": "business", "/stations": "business", "/for": "industries",
};
function sectionOf(pathname: string) {
  const root = `/${pathname.split("/")[1]}`;
  return menus.find((m) => m.href === root)?.id ?? SECTION[root] ?? root;
}

/**
 * Site header (Figma SiteHeader 12:204). Lives in the root layout, so it stays put while pages change under it.
 * Menus open on hover (mouse) or click, over the page rather than pushing it down. Moving to another menu keeps the
 * sheet in place: it resizes and swaps its content. A click pins a menu; Escape, an outside click, leaving the header
 * (when not pinned) or navigating closes it.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const section = sectionOf(pathname);
  const [menu, setMenu] = useState<MenuState>({ open: null, shown: null, switching: false });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [path, setPath] = useState(pathname);
  const headerRef = useRef<HTMLElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const pinned = useRef(false);

  const show = useCallback((id: string | null) => {
    window.clearTimeout(timer.current);
    if (!id) pinned.current = false;
    setMenu((cur) => {
      if (cur.open === id) return cur;
      return id ? { open: id, shown: id, switching: cur.open !== null } : { ...cur, open: null, switching: false };
    });
  }, []);
  const close = useCallback(() => show(null), [show]);
  const later = (id: string | null, ms: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => show(id), ms);
  };

  // Back and forward also close whatever is open.
  if (path !== pathname) {
    setPath(pathname);
    setMenu((cur) => ({ ...cur, open: null, switching: false }));
    setDrawerOpen(false);
  }

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // The sheet takes the height of the menu it shows, and follows it when the window is resized.
  useLayoutEffect(() => {
    const sheet = sheetRef.current;
    const panel = menu.shown ? document.getElementById(`menu-${menu.shown}`) : null;
    if (!sheet || !panel) return;
    const fit = () => { sheet.style.height = `${panel.offsetHeight + sheet.offsetHeight - sheet.clientHeight}px`; };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(panel);
    return () => observer.disconnect();
  }, [menu.shown]);

  // Escape returns focus to the trigger; a click outside the header closes the menu.
  useEffect(() => {
    if (!menu.open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      document.getElementById(`trigger-${menu.open}`)?.focus();
      close();
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menu.open, close]);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const dismissDrawer = useCallback(() => {
    setDrawerOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  return (
    <header
      ref={headerRef}
      className={styles.header}
      onPointerEnter={(e) => { if (e.pointerType === "mouse" && menu.open) window.clearTimeout(timer.current); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse" && !pinned.current) later(null, HOVER_CLOSE); }}
      onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close(); }}
    >
      <div className={styles.utility}>
        <p className={styles.utilityContact}>
          <a href={contact.phoneHref}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
        <ThemeToggle className={styles.utilityTheme} />
      </div>
      <div className={styles.bar}>
        <Link href="/" className={styles.brand} aria-label="Sarki Energy home" onClick={close}>
          <Logo size={32} />
          <span>Sarki Energy</span>
        </Link>

        <nav className={styles.nav} aria-label="Main">
          {menus.map((m) => (
            <button
              key={m.id}
              id={`trigger-${m.id}`}
              type="button"
              className={styles.navItem}
              data-current={section === m.id || undefined}
              aria-expanded={menu.open === m.id}
              aria-controls={`menu-${m.id}`}
              onPointerEnter={(e) => { if (e.pointerType === "mouse") later(m.id, HOVER_OPEN); }}
              onClick={() => {
                // A click on a menu that hover just opened keeps it open; the next click closes it.
                if (menu.open === m.id && pinned.current) return close();
                pinned.current = true;
                show(m.id);
              }}
              onKeyDown={(e) => {
                if (e.key !== "ArrowDown") return;
                e.preventDefault();
                pinned.current = true;
                show(m.id);
                window.setTimeout(() => document.querySelector<HTMLElement>(`#menu-${m.id} a`)?.focus(), 60);
              }}
            >
              {m.label}
              <CaretDown size={16} className={styles.caret} aria-hidden="true" />
            </button>
          ))}
          {plainLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={styles.navItem}
              data-current={section === l.href || undefined}
              aria-current={pathname === l.href ? "page" : undefined}
              onPointerEnter={(e) => { if (e.pointerType === "mouse") later(null, HOVER_OPEN); }}
              onClick={close}
            >
              {l.label}
              {l.soon ? <SoonTag /> : null}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <AudienceSwitch pathname={pathname} onNavigate={close} />
          <Link href="/search" className={`${styles.iconButton} ${styles.search}`} aria-label="Search" onClick={close}>
            <MagnifyingGlass size={20} aria-hidden="true" />
          </Link>
          {storeOpen ? <CartLink className={styles.iconButton} onClick={close} /> : null}
          <Button href="/quote" variant="accent" className={styles.desktopOnly}>Request a quote</Button>
          <button
            ref={menuButtonRef}
            type="button"
            className={`${styles.iconButton} ${styles.menuButton}`}
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="site-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <List size={24} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div ref={sheetRef} className={styles.sheet} data-open={menu.open !== null} data-switching={menu.switching}>
        {menus.map((m) => (
          <MegaMenu key={m.id} menu={m} shown={menu.shown === m.id} open={menu.open === m.id} onNavigate={close} />
        ))}
      </div>

      <Drawer open={drawerOpen} section={section} pathname={pathname} onNavigate={closeDrawer} onDismiss={dismissDrawer} />
    </header>
  );
}

function MegaMenu({ menu, shown, open, onNavigate }: { menu: Menu; shown: boolean; open: boolean; onNavigate: () => void }) {
  return (
    <div id={`menu-${menu.id}`} className={styles.panel} data-shown={shown} inert={!open}>
      <div className={styles.intro}>
        <p className={styles.introOverline}>{menu.intro.overline}</p>
        <p className={styles.introTitle}>{menu.intro.title}</p>
        <p className={styles.introLead}>{menu.intro.lead}</p>
        <ul className={styles.introLinks}>
          {menu.intro.links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={styles.arrowLink} onClick={onNavigate}>
                {l.label}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.columns}>
        {menu.columns.map((col, i) => (
          <div key={i} className={styles.column}>
            {/* Columns without a heading keep the space so items line up with their neighbours. */}
            <p className={styles.columnHeading} aria-hidden={!col.heading}>{col.heading ?? " "}</p>
            <ul>
              {col.items.map((item) => (
                <li key={item.title}>
                  <Link href={item.href} className={styles.item} onClick={onNavigate}>
                    <span className={styles.itemTitle}>
                      {item.title}
                      {item.status ? <CapabilityStatus status={item.status} /> : null}
                    </span>
                    {item.text ? <span className={styles.itemText}>{item.text}</span> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {menu.feature ? (
          <div className={styles.feature}>
            <p className={styles.featureOverline}>{menu.feature.overline}</p>
            <p className={styles.featureTitle}>{menu.feature.title}</p>
            <p className={styles.featureBody}>{menu.feature.body}</p>
            <Link href={menu.feature.link.href} className={`${styles.arrowLink} ${styles.featureLink}`} onClick={onNavigate}>
              {menu.feature.link.label}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}

type DrawerProps = { open: boolean; section: string; pathname: string; onNavigate: () => void; onDismiss: () => void };

/** Full-screen menu below 1280px. It unrolls from the header bar; the rows follow once, top to bottom. */
function Drawer({ open, section, pathname, onNavigate, onDismiss }: DrawerProps) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // While open: the page behind stops scrolling, Escape closes, Tab stays inside, and a wider window closes it.
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onDismiss();
      if (e.key !== "Tab" || !ref.current) return;
      const all = [...ref.current.querySelectorAll<HTMLElement>("a[href], button")].filter((el) => !el.closest("[inert]"));
      const edge = e.shiftKey ? all[0] : all[all.length - 1];
      if (document.activeElement !== edge) return;
      e.preventDefault();
      (e.shiftKey ? all[all.length - 1] : all[0]).focus();
    };
    const wide = window.matchMedia("(min-width: 1280px)");
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onNavigate);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onNavigate);
      document.documentElement.style.overflow = "";
    };
  }, [open, onDismiss, onNavigate]);

  const row = (i: number) => ({ "--i": i }) as CSSProperties;

  return (
    <div ref={ref} id="site-drawer" className={styles.drawer} data-open={open} inert={!open} role="dialog" aria-modal="true" aria-label="Menu">
      <div className={styles.drawerTop}>
        <Link href="/" className={styles.brand} aria-label="Sarki Energy home" onClick={onNavigate}>
          <Logo size={32} />
          <span>Sarki Energy</span>
        </Link>
        <AudienceSwitch pathname={pathname} onNavigate={onNavigate} />
        <Link href="/search" className={`${styles.iconButton} ${styles.search}`} aria-label="Search" onClick={onNavigate}>
          <MagnifyingGlass size={20} aria-hidden="true" />
        </Link>
        <button ref={closeRef} type="button" className={`${styles.iconButton} ${styles.menuButton}`} aria-label="Close menu" onClick={onDismiss}>
          <X size={24} aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Main" className={styles.drawerNav}>
        <ul>
          <li className={styles.drawerRow} style={row(0)}>
            <Link href="/" className={styles.drawerSection} aria-current={pathname === "/" ? "page" : undefined} onClick={onNavigate}>Home</Link>
          </li>
          {menus.map((m, i) => {
            const isOpen = expanded === m.id;
            const items = m.columns.flatMap((c) => c.items);
            return (
              <li key={m.id} className={styles.drawerRow} style={row(i + 1)}>
                <button
                  type="button"
                  className={styles.drawerSection}
                  data-current={section === m.id || undefined}
                  aria-expanded={isOpen}
                  aria-controls={`drawer-${m.id}`}
                  onClick={() => setExpanded(isOpen ? null : m.id)}
                >
                  {m.label}
                  <CaretDown size={24} className={styles.caret} aria-hidden="true" />
                </button>
                <div id={`drawer-${m.id}`} className={styles.fold} data-open={isOpen} inert={!isOpen}>
                  <ul className={styles.drawerItems}>
                    {items.map((item) => (
                      <li key={item.title}>
                        <Link href={item.href} onClick={onNavigate}>
                          {item.title}
                          {item.status ? <CapabilityStatus status={item.status} /> : null}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link href={m.intro.links[0].href} onClick={onNavigate}>{m.intro.links[0].label}</Link>
                    </li>
                  </ul>
                </div>
              </li>
            );
          })}
          {plainLinks.map((l, i) => (
            <li key={l.href} className={styles.drawerRow} style={row(menus.length + 1 + i)}>
              <Link href={l.href} className={styles.drawerSection} aria-current={pathname === l.href ? "page" : undefined} onClick={onNavigate}>
                {l.label}
                {l.soon ? <SoonTag /> : null}
              </Link>
            </li>
          ))}
          <li className={`${styles.drawerRow} ${styles.searchRow}`} style={row(menus.length + 1 + plainLinks.length)}>
            <Link href="/search" className={styles.drawerSection} aria-current={pathname === "/search" ? "page" : undefined} onClick={onNavigate}>
              Search
              <MagnifyingGlass size={24} aria-hidden="true" />
            </Link>
          </li>
          <li className={styles.drawerRow} style={row(menus.length + 2 + plainLinks.length)}>
            <ThemeToggle className={styles.drawerSection} iconSize={24} />
          </li>
        </ul>
      </nav>

      <div className={styles.drawerActions}>
        <Button href="/quote" variant="accent" size="lg" block>Request a quote</Button>
        <Button href="/contact" variant="secondary" size="lg" block>Talk to us</Button>
        <p className={styles.drawerContact}>
          <a href={contact.phoneHref}>{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
      </div>
    </div>
  );
}
