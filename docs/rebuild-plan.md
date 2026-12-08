# Homepage rebuild: hybrid direction (2026-11-24)

The client asked for a new direction based on https://sarkii.netlify.app/ and the NavikX reference image, while keeping the design style we already built. Decision: **hybrid**. We keep the Sarki design system (Host Grotesk, the Major Third scale, spacing, radii, Phosphor, motion and components). We swap the light, black-and-white base for a **dark green brand surface** with Volt as the accent. Home goes first; inner pages follow once the client approves it.

## What we take from each source

| Source | We take | We leave |
|---|---|---|
| sarkii.netlify.app | Sitemap and content: Energy / Infrastructure / Technology business cards, Featured Works, SarkiEnergy App (coming soon), SolarConnect, CoPower Networks, Store, support band, footer details | Outfit font, lowercase display, lime gradient, 22–28px radii |
| NavikX image | Section patterns: photo hero with a floating badge, trusted-partner strip, three commitment cards (one filled with the accent), "Who we are" stats with mission/vision cards, partner logo row, image solution cards, impact-numbers band, industries icons, CTA with photo | Its palette, its type and its copy |
| Our design system | Every token except surfaces, plus all components, voice, the "Available now" versus "In development" rule and motion | — |

## Palette (built from primitives we already have, so no new hues)

| New semantic token | Value | Use |
|---|---|---|
| `surface-brand` | `volt-950` #062517 | Hero, dark bands, footer |
| `surface-brand-raised` | `volt-900` #0b3f27 | Cards on dark bands |
| `line-brand` | `volt-800` #105c39 | Card borders on dark |
| `ink-on-brand` / `-muted` | white / `volt-200` #a6e3c4 | Text on dark green (contrast still to be checked) |
| `accent` | `volt-500` #2BB673, with black on-accent text | Main CTA, the filled commitment card, the stat band |
| `surface` / `surface-subtle` | unchanged white / neutral | Light sections, like NavikX's cream "Who we are" band |

These tokens go in `design-system/scripts/build_tokens.py` and are then synced to `site/`. Light and dark themes stay first-class.

## Homepage section order

1. Header overlay on dark green, with the accent pill "Talk to us".
2. Hero with a full-bleed photo and a dark-green gradient. The headline stays "Energy you can plan around.", with the business-line tabs and a floating "Available now" badge.
3. Trusted-partner strip: photo, line and three proof points.
4. Our business: Energy / Infrastructure / Technology image cards.
5. Who we are (light): stats plus mission and vision cards. **Stats need [confirm] from Sarki.**
6. Featured works.
7. Impact-numbers band (accent). **[confirm]**
8. Platforms: SarkiEnergy App, SolarConnect and CoPower Networks, each labelled "In development" or "Available now".
9. Store: "Have it all. And more."
10. Industries we serve, as icons.
11. Insights.
12. A CTA band with a photo, then the dark-green footer.

## Build steps

Code only: no Figma changes for this rebuild.

1. Add the brand-surface tokens, rebuild them and sync them to `site/`.
2. Add `tone="brand"` variants to Section, Card, CTABand, SiteHeader and SiteFooter.
3. Build the new home sections: TrustStrip, CommitmentCards, ImpactBand and PlatformBand. Reuse the existing ones where they fit.
4. Rewrite `src/content/home.ts` from the sarkii content in our voice.
5. Run a contrast and accessibility pass, then `break-ui`, mobile and reduced motion.
6. Deploy the preview with `pnpm deploy` and send it to the client.

## Update, 24 Nov 2026 (later)

- **Content:** the homepage now carries the live site's copy and sections (https://sarkii.netlify.app/), nothing invented: hero, Our business, Featured works, SarkiEnergy App, SolarConnect App and CoPower Networks, Store, support band. The invented trust strip, commitments and about sections were removed.
- **Colour:** Volt #2BB673 was replaced. It shared a hue with the dark green (H ~157), so it read as a lighter copy of the base. Now a hue-shifted **lime** ramp (accent, H 118 to 154) sits on a low-chroma **forest** ramp (base, H 145 to 160): warm highlights, cool shadows. Tokens are in `design-system/scripts/build_tokens.py`.
- **Hero:** one photo (Lekki-Ikoyi Link Bridge at night, Unsplash), no business-line tabs, no eyebrows.
- **Footer (site-wide):** forest green, with the live site's footer content (company, RC, address, Explore, Platforms, Solutions), "Soon" tags on things not live yet, a Company column, and the wordmark set large.

## Update, 8 Dec 2026: Next.js security upgrade done

- `site/` moved from Next.js 16.4.2 (flagged with "SecurityFatalError: affected by a known security vulnerability", which only got past `next build` on a retry) to **16.4.6**, the latest 16.4 patch. `eslint-config-next` follows it to 16.4.6, and `@opennextjs/cloudflare` goes from 1.20.13 to **1.20.20**, whose peer range needs Next `>=16.4.5`.
- `tsc`, `pnpm lint` and three `pnpm build` runs in a row pass first time with no security error; `opennextjs-cloudflare build` also passes. Dev-server check: home, Homes, Business, Store, a product page, cart, a business line and a product category all load, and add to cart updates the cart badge.
- The live preview still runs 16.4.2 until the next `pnpm run deploy` from `site/`.
