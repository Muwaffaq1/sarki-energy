// The partners Sarki has approved for the site (2 Jan 2027). Add others only when Sarki approves them.
// Sizes are the image files' own.
// `mark` is a one-colour SVG for the moving strip, traced from the best file we have. Swap in the partners' own vectors when Sarki sends them, keeping `ratio` (width ÷ height) right.
export const partners: { name: string; logo: string; width: number; height: number; mark: { src: string; ratio: number } }[] = [
  { name: "Junaid", logo: "/photos/partners/junaid.png", width: 320, height: 216, mark: { src: "/logos/partners/junaid.svg", ratio: 1.803 } },
  { name: "Deye", logo: "/photos/partners/deye.png", width: 398, height: 172, mark: { src: "/logos/partners/deye.svg", ratio: 2.504 } },
  { name: "Dalfat Oil & Gas", logo: "/photos/partners/dalfat.png", width: 424, height: 192, mark: { src: "/logos/partners/dalfat.svg", ratio: 2.337 } },
  { name: "Kärtel", logo: "/photos/partners/kartel.png", width: 484, height: 160, mark: { src: "/logos/partners/kartel.svg", ratio: 3.547 } },
];
