// Our business index, matching Figma (Templates → 21 Our business, 86:9492).
// The lines come from the same data as the Home tiles, listed with what runs today first. Statuses [confirm].
import { businessLines } from "./home";

export const businessHero = {
  eyebrow: "Our business",
  title: "Five businesses across the energy value chain.",
  lead: "Supply, power, engineering, infrastructure and haulage, from one accountable team.",
  image: { src: "/photos/brand/battery-container.jpg", alt: "Engineers beside a black Sarki Energy container at a loading depot" },
};

export const businessIndex = [...businessLines]
  .map((line) => ({ ...line, tags: line.services.split(" · ") }));
