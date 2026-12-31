// Products index and category pages, matching Figma Templates → 23 Products and 24 Product category.
// Quote-led (PRD §8): no prices or cart. Every product carries a status (PRD §31). [confirm] = check with Sarki.
import type { IconName } from "@/components/ui/Icon";
import type { Capability } from "@/components/ui/Status";

export type Product = { slug: string; name: string; text: string; status: Capability; icon: IconName; image?: string };

export type ProductCategory = {
  slug: string;
  title: string;
  hero: { title: string; lead: string };
  image: { src: string; alt: string };
  products: Product[];
  faqs: { q: string; a: string }[];
  cta: { title: string; text: string };
};

export const productsHero = {
  eyebrow: "Products",
  title: "Fuels, power equipment and road materials, supplied to specification.",
  image: { src: "/photos/brand/tanker-white.jpg", alt: "A white Sarki Energy fuel tanker" },
  lead: "Tell us the product, quantity and delivery point. We confirm price, availability and delivery before you commit.",
};

export const orderingSteps = [
  { kicker: "Request", title: "Product, quantity, site", text: "Tell us what you need, how much and where it goes." },
  { kicker: "Confirm", title: "Price and date agreed", text: "You see price, availability and delivery date before anything moves." },
  { kicker: "Deliver", title: "On the agreed day", text: "Delivered or installed, with quantities checked on arrival." },
  { kicker: "Support", title: "After it arrives", text: "Delivery notes, warranties and service from the same team." },
];

export const productCategoryPages: ProductCategory[] = [
  {
    slug: "fuels",
    title: "Fuels",
    hero: {
      title: "Petrol, diesel, aviation fuel and gas, on schedule.",
      lead: "Bulk and scheduled supply of PMS, AGO, ATK, LPG and CNG for fleets, plant, generators, kitchens and stations. Tell us the product, quantity and delivery point; we confirm price and delivery before you commit.",
    },
    image: { src: "/photos/brand/fuel-station.jpg", alt: "A car refuelling under a Sarki Energy canopy" },
    products: [
      { slug: "pms", name: "Premium Motor Spirit (PMS)", text: "Petrol for vehicles and generators.", status: "available", icon: "gas-pump", image: "/photos/brand/station-dusk.jpg" },
      { slug: "ago", name: "Automotive Gas Oil (AGO)", text: "Diesel for fleets, plant and power generation.", status: "available", icon: "gas-pump", image: "/photos/brand/tanker-white.jpg" },
      { slug: "atk", name: "Aviation Turbine Fuel (ATK)", text: "For approved aviation customers.", status: "available", icon: "gas-can", image: "/photos/brand/tanker-black.jpg" },
      { slug: "lpg", name: "Liquefied petroleum gas (LPG)", text: "Cylinders and bulk supply for homes, kitchens and industry.", status: "available", icon: "gas-can", image: "/photos/store/lpg-cylinder.jpg" },
      { slug: "cng", name: "Compressed natural gas (CNG)", text: "For converted vehicles and industrial users.", status: "available", icon: "truck", image: "/photos/brand/cng-refuelling.jpg" },
      { slug: "lng", name: "Liquefied natural gas (LNG)", text: "For large industrial users. In development.", status: "in-development", icon: "flame", image: "/photos/store/lpg-sphere.jpg" },
    ],
    faqs: [
      { q: "What is the minimum order?", a: "[confirm: minimum order volume]. Tell us the product, quantity and delivery point and we confirm price and availability." },
      { q: "Can you deliver on a fixed schedule?", a: "Yes. We plan recurring deliveries around your consumption and adjust them as it changes." },
      { q: "Do you deliver cooking gas to homes?", a: "Yes. Weight-checked refills and cylinder exchanges for households and estates. Businesses can arrange scheduled refills." },
    ],
    cta: { title: "Tell us what you burn in a month.", text: "Send the product, the volume and the site. We come back with a price and a delivery plan." },
  },
  {
    slug: "power",
    title: "Power products",
    hero: {
      title: "The equipment we install, supplied to you.",
      lead: "Solar panels, inverters, batteries and storage systems, specified for your load. Buy the kit on its own or with installation by our engineers.",
    },
    image: { src: "/photos/brand/install-inverter-wall.jpg", alt: "Inverters above a row of lithium batteries" },
    products: [
      { slug: "solar-panels", name: "Solar panels", text: "Monocrystalline and bifacial modules.", status: "available", icon: "solar-panel", image: "/photos/brand/install-green-roof.jpg" },
      { slug: "inverters-batteries", name: "Inverters and batteries", text: "Hybrid inverters and lithium storage.", status: "available", icon: "battery-charging", image: "/photos/brand/install-inverter-batteries.jpg" },
      { slug: "storage", name: "Energy storage systems", text: "Commercial and industrial BESS.", status: "available", icon: "warehouse", image: "/photos/brand/battery-container.jpg" },
      { slug: "ev-charging", name: "EV charging and electrical", text: "DC fast chargers, cables and protection.", status: "available", icon: "charging-station", image: "/photos/brand/ev-station.jpg" },
    ],
    faqs: [
      { q: "Can I buy equipment without installation?", a: "Yes. We can also install it, or check an installer’s design before you buy." },
      { q: "What warranty comes with the equipment?", a: "Warranty terms depend on the manufacturer and are confirmed with your quote." },
      { q: "Which brands do you supply?", a: "Our partners include Deye, Felicity Solar and Jinko Solar. We specify equipment for your load rather than push one brand." },
    ],
    cta: { title: "Send us your parts list.", text: "Panels, inverters, batteries or a full system: we quote project and wholesale supply." },
  },
  {
    slug: "road",
    title: "Road materials",
    hero: {
      title: "Coal tar and asphalt for the roads you build.",
      lead: "Bitumen, asphalt, coal tar and emulsions for road contractors, estates and public works. Tell us the grade, quantity and site; we confirm price and delivery before you commit.",
    },
    // Placeholder until Sarki supplies a road-works photo.
    image: { src: "/photos/store/road-asphalt.jpg", alt: "A road roller on fresh asphalt" },
    products: [
      { slug: "bitumen", name: "Bitumen", text: "Penetration-grade binder for asphalt and surface dressing. [confirm grades]", status: "available", icon: "drop-half" },
      { slug: "asphalt", name: "Asphalt", text: "Hot-mix asphalt for roads, estates and paving.", status: "available", icon: "road-horizon" },
      { slug: "coal-tar", name: "Coal tar", text: "Binders and sealants for road surfaces.", status: "available", icon: "drop-half" },
      { slug: "emulsions", name: "Emulsions and cutbacks", text: "Prime and tack coats for new and resurfaced roads.", status: "available", icon: "truck" },
    ],
    faqs: [
      { q: "Do you supply to government road projects?", a: "Yes. [confirm: procurement registrations]. Send the bill of quantities and we quote against it." },
      { q: "Can you deliver to site?", a: "[confirm: delivery and haulage for road materials]. We confirm delivery with the quote." },
    ],
    cta: { title: "Building a road?", text: "Send the grade, the quantity and the site. We come back with a price and a delivery plan." },
  },
];

export function getProductCategory(slug: string) {
  return productCategoryPages.find((c) => c.slug === slug);
}
