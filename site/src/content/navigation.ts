// Header navigation and mega menus, matching Figma (Organisms → MegaMenu 73:836, SiteHeader Menu open 74:714 / 74:827).
// Statuses are [confirm with Sarki before launch].
import { storeOpen } from "./store-status";
import type { Capability } from "@/components/ui/Status";

export type MenuItem = { title: string; text?: string; href: string; status?: Capability };
export type MenuColumn = { heading?: string; items: MenuItem[] };

export type Menu = {
  id: string;
  label: string;
  href: string;
  intro: { overline: string; title: string; lead: string; links: { label: string; href: string }[] };
  columns: MenuColumn[];
  feature?: { overline: string; title: string; body: string; link: { label: string; href: string } };
};

export const menus: Menu[] = [
  {
    id: "about",
    label: "About",
    href: "/about",
    intro: {
      overline: "About",
      title: "Who we are and how we work.",
      lead: "Our mission, how we deliver a project, and a note from our CEO.",
      links: [{ label: "About Sarki Energy", href: "/about" }],
    },
    // One link per page: the sections of /about are reached by reading it, not from five links to the same place.
    columns: [
      {
        heading: "Work with us",
        items: [
          { title: "Partners", text: "Work with us on stations, supply and projects.", href: "/partners" },
          { title: "Careers", text: "Open roles in engineering, operations and supply.", href: "/careers" },
        ],
      },
      {
        heading: "What we’re building",
        items: [
          { title: "Platforms", text: "CoPower Network, bearings.ng and energybase.ng.", href: "/platforms" },
          { title: "Sustainability", text: "Cleaner cooking, gas for transport, solar first.", href: "/sustainability" },
        ],
      },
    ],
    feature: {
      overline: "Sarki Energy",
      title: "Integrated Energy. Built for Progress.",
      body: "Fuel, gas, power and the engineering that connects them, for homes, businesses, industry and institutions.",
      link: { label: "See our projects", href: "/projects" },
    },
  },
  {
    id: "business",
    label: "Our business",
    href: "/business",
    intro: {
      overline: "Our business",
      title: "Five businesses across the energy value chain.",
      lead: "Supply, power, engineering, infrastructure and haulage, from one accountable team.",
      links: [{ label: "All of our business", href: "/business" }],
    },
    columns: [
      {
        items: [
          { title: "Oil & gas trading", text: "PMS, AGO, ATK, LPG and CNG, bulk and on schedule.", href: "/business/oil-gas-trading" },
          { title: "Power & renewables", text: "Solar, storage and hybrid systems sized on your load.", href: "/business/power-renewables" },
          { title: "Engineering & EPC", text: "Design, installation, commissioning and O&M.", href: "/business/engineering-epc" },
        ],
      },
      {
        items: [
          { title: "Energy infrastructure", text: "Mini-grids, CNG and fuel stations, IPP and depots.", href: "/business/infrastructure" },
          { title: "Logistics & haulage", text: "Fuel and gas haulage, distribution and fleets.", href: "/business/logistics" },
        ],
      },
    ],
  },
  {
    id: "products",
    label: "Products",
    href: "/products",
    intro: {
      overline: "Products",
      title: "Fuels, power equipment and road materials.",
      lead: "Tell us the product, quantity and delivery point. We confirm price and delivery before you commit.",
      links: [
        { label: "All products", href: "/products" },
      ],
    },
    columns: [
      {
        heading: "Fuels",
        items: [
          { title: "PMS and AGO", text: "Petrol and diesel for vehicles, plant and power.", href: "/products/fuels#pms" },
          { title: "ATK", text: "For approved aviation customers.", href: "/products/fuels#atk" },
          { title: "LPG and CNG", text: "Cooking gas, bulk LPG and CNG for vehicles.", href: "/products/fuels#lpg" },
        ],
      },
      {
        heading: "Power",
        items: [
          { title: "Solar & power", text: "Panels, inverters and hybrid systems.", href: "/products/power" },
          { title: "Energy storage", text: "Lithium batteries and commercial BESS.", href: "/products/power#storage" },
          { title: "EV charging", text: "Chargers, cables and protection.", href: "/products/power#ev-charging" },
        ],
      },
      {
        heading: "Road",
        items: [
          { title: "Coal tar and asphalt", text: "Bitumen, asphalt and coal tar for roads.", href: "/products/road" },
          { title: "Emulsions", text: "Prime and tack coats.", href: "/products/road#emulsions" },
        ],
      },
    ],
  },
  {
    id: "industries",
    label: "Industries",
    href: "/industries",
    intro: {
      overline: "Industries",
      title: "Every sector draws power differently.",
      lead: "Find the products and services that fit your site and your load.",
      links: [{ label: "All industries", href: "/industries" }],
    },
    columns: [
      {
        heading: "Industries",
        items: [
          { title: "Residential", text: "Homes, estates and communities.", href: "/industries/residential" },
          { title: "Commercial", text: "Offices, retail and property.", href: "/industries/commercial" },
          { title: "Industrial", text: "Factories and processing plants.", href: "/industries/industrial" },
          { title: "Hospitality", text: "Hotels and restaurants.", href: "/industries/hospitality" },
          { title: "Education", text: "Schools and universities.", href: "/industries/education" },
        ],
      },
      {
        items: [
          { title: "Healthcare", text: "Hospitals, clinics, cold chain.", href: "/industries/healthcare" },
          { title: "Transport & mobility", text: "Fuel, CNG, EV charging, fleets.", href: "/industries/transport" },
          { title: "Government & public", text: "Agencies and public infrastructure.", href: "/industries/government" },
          { title: "Agriculture & mining", text: "Farms, processing and mine sites.", href: "/industries/agriculture-mining" },
          { title: "Construction", text: "Contractors, roads and estates.", href: "/industries/construction" },
          { title: "Energy companies", text: "Supply, infrastructure, services.", href: "/industries/energy-companies" },
        ],
      },
      {
        heading: "I am a…",
        items: [
          { title: "Homeowner", href: "/for/homeowners" },
          { title: "Business", href: "/for/businesses" },
          { title: "Industrial customer", href: "/for/industrial" },
          { title: "Filling station", href: "/for/filling-stations" },
          { title: "Fleet operator", href: "/for/fleets" },
          { title: "Institution", href: "/for/institutions" },
          { title: "Energy company", href: "/for/energy-companies" },
          { title: "Government / development organisation", href: "/for/government" },
        ],
      },
    ],
  },
];

export const plainLinks = [
  { label: "Store", href: "/store", soon: !storeOpen },
  { label: "Projects", href: "/projects", soon: false },
];
