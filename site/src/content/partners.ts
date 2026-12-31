// Partners listed in Sarki's company profile (SEL Profile.pdf, 31 Dec 2026). Sizes are the image files' own.
// `mark` is a one-colour SVG for the moving strip: Jinko Solar's is a published vector, the rest are traced from the best
// file we have. Swap in the partners' own vectors when Sarki sends them, keeping `ratio` (width ÷ height) right.
export const partners: { name: string; logo: string; width: number; height: number; mark: { src: string; ratio: number } }[] = [
  { name: "Vision Gas & Power", logo: "/photos/partners/vision-gas-power.png", width: 550, height: 156, mark: { src: "/logos/partners/vision-gas-power.svg", ratio: 4.067 } },
  { name: "Junaid", logo: "/photos/partners/junaid.png", width: 320, height: 216, mark: { src: "/logos/partners/junaid.svg", ratio: 1.803 } },
  { name: "Deye", logo: "/photos/partners/deye.png", width: 398, height: 172, mark: { src: "/logos/partners/deye.svg", ratio: 2.504 } },
  { name: "Felicity Solar", logo: "/photos/partners/felicity-solar.png", width: 564, height: 212, mark: { src: "/logos/partners/felicity-solar.svg", ratio: 3.838 } },
  { name: "Supanova Energy Services", logo: "/photos/partners/supanova.png", width: 640, height: 220, mark: { src: "/logos/partners/supanova.svg", ratio: 3.893 } },
  { name: "MSN Energy Resource", logo: "/photos/partners/msn-energy.png", width: 316, height: 184, mark: { src: "/logos/partners/msn-energy.svg", ratio: 1.824 } },
  { name: "Dalfat Oil & Gas", logo: "/photos/partners/dalfat.png", width: 424, height: 192, mark: { src: "/logos/partners/dalfat.svg", ratio: 2.337 } },
  { name: "Kärtel", logo: "/photos/partners/kartel.png", width: 484, height: 160, mark: { src: "/logos/partners/kartel.svg", ratio: 3.547 } },
  { name: "Haisic", logo: "/photos/partners/haisic.png", width: 348, height: 108, mark: { src: "/logos/partners/haisic.svg", ratio: 3.915 } },
  { name: "Jinko Solar", logo: "/photos/partners/jinko-solar.png", width: 500, height: 184, mark: { src: "/logos/partners/jinko-solar.svg", ratio: 2.996 } },
];
