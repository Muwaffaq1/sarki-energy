// Business line pages (/business/[line]), matching Figma Templates → 22 Business line.
// Available lines: services, how we deliver, why it matters, questions.
// In-development lines: what we're building, where it stands today, questions, and a way to get involved.
// Never imply assets Sarki doesn't have (PRD §31). [confirm] marks facts Sarki must check before launch.
import type { IconName } from "@/components/ui/Icon";
import type { Capability } from "@/components/ui/Status";
import { lifecycle } from "./about";

/** Each service has its own photo on the business line page; the icon is for the /services list. */
type Item = { title: string; text: string; icon: IconName; image: string };
type Step = { kicker: string; title: string; text: string };
type Point = { title: string; text: string };
type Faq = { q: string; a: string };

export type BusinessLine = {
  slug: string;
  title: string;
  status: Capability;
  hero: { title: string; lead: string };
  image: { src: string; alt: string };
  servicesTitle: string;
  services: Item[];
  stages?: { title: string; steps: Step[]; image: { src: string; alt: string } };
  why?: { title: string; points: Point[] };
  today?: { now: string; next: string };
  faqs: Faq[];
  cta: { title: string; text: string; primary: { label: string; href: string } };
};

const quote = { label: "Request a quote", href: "/quote" };

export const businessLinePages: BusinessLine[] = [
  {
    slug: "oil-gas-trading",
    image: { src: "/photos/brand/fuel-station.jpg", alt: "A car refuelling under a Sarki Energy canopy" },
    title: "Oil & gas trading",
    status: "available",
    hero: {
      title: "Fuel and gas that arrive on the day you planned.",
      lead: "PMS, AGO, ATK, LPG and CNG in bulk, for fleets, plants, generators, kitchens and stations, delivered on a schedule you set and priced before you commit.",
    },
    servicesTitle: "What we supply.",
    services: [
      { title: "PMS and AGO", text: "Petrol and diesel by the tanker load for stations, telecom sites, factories, hotels, hospitals and construction sites.", icon: "gas-pump", image: "/photos/brand/station-dusk.jpg" },
      { title: "LPG plants and home delivery", text: "Refilling plants, bulk tanks and scheduled refills for kitchens and institutions, and weight-checked cylinders to your door.", icon: "gas-can", image: "/photos/brand/lpg-station.jpg" },
      { title: "CNG refuelling", text: "Mobile daughter stations and fast-fill dispensers for buses, trucks and cars.", icon: "truck", image: "/photos/brand/cng-station-white.jpg" },
      { title: "CNG conversion", text: "Petrol and diesel vehicles converted to bi-fuel or dedicated CNG, with certified kits and a safety inspection.", icon: "wrench", image: "/photos/brand/cng-refuelling.jpg" },
      { title: "CNG-powered generators", text: "Supply, gas piping and commissioning of sound-attenuated generators for factories, estates and commercial sites.", icon: "factory", image: "/photos/brand/gas-generator.jpg" },
      { title: "ATK and road products", text: "Aviation fuel, bitumen, coal tar, asphalt, and prime and tack coat emulsions.", icon: "road-horizon", image: "/photos/store/road-asphalt.jpg" },
    ],
    stages: {
      title: "From order to delivery note.", image: { src: "/photos/brand/tanker-white.jpg", alt: "A white Sarki Energy fuel tanker at a depot" },
      steps: [
        { kicker: "Request", title: "Product, quantity, site", text: "Tell us what you need, how much and where it goes." },
        { kicker: "Confirm", title: "Price and date agreed", text: "You see price, quantity and delivery date before anything moves." },
        { kicker: "Deliver", title: "On the agreed day", text: "Delivered to your tanks or site, with quantities checked on arrival." },
        { kicker: "Record", title: "Paperwork you can file", text: "A delivery note for every drop, ready for your accounts." },
      ],
    },
    why: {
      title: "Fuel stops being the thing you chase.",
      points: [
        { title: "No dry tanks", text: "Deliveries are planned from your actual burn rate, not guesswork." },
        { title: "One price, agreed first", text: "No surprises between the quote and the invoice." },
        { title: "A record of every drop", text: "Quantities and delivery notes for every site you run." },
      ],
    },
    faqs: [
      { q: "What is the minimum order?", a: "[confirm: minimum order volume]. Tell us the product, quantity and delivery point and we confirm price and availability." },
      { q: "Where do you deliver?", a: "[confirm: delivery coverage]. We confirm the delivery date with your quote." },
      { q: "Do you deliver cooking gas to homes?", a: "Yes. We deliver weight-checked refills and cylinder exchanges to households and estates. Order from the Homes page or by phone and we confirm the delivery time." },
    ],
    cta: { title: "Tell us what you burn in a month.", text: "Send the product, the volume and the site. We come back with a price and a delivery plan.", primary: quote },
  },
  {
    slug: "power-renewables",
    image: { src: "/photos/brand/warehouse-solar.jpg", alt: "Rooftop solar and battery containers at a warehouse" },
    title: "Power & renewables",
    status: "available",
    hero: {
      title: "Sun by day. Battery by night.",
      lead: "From a single home system to a mini-grid or a utility-scale array: solar designed around the load you actually run, and installed to last.",
    },
    servicesTitle: "Six ways we put solar to work.",
    services: [
      { title: "Home solar and batteries", text: "Rooftop solar, hybrid inverters and lithium batteries, sized for homes, estates and offices.", icon: "house", image: "/photos/brand/home-solar.jpg" },
      { title: "Commercial solar and BESS", text: "Rooftop arrays and battery storage for industrial and commercial sites, sized on measured load.", icon: "battery-charging", image: "/photos/brand/battery-container.jpg" },
      { title: "Community mini-grids", text: "Isolated and interconnected solar mini-grids with smart meters, for off-grid communities and commercial clusters.", icon: "users-three", image: "/photos/brand/mini-grid.jpg" },
      { title: "Utility-scale solar", text: "Large arrays for industrial sites and grid supply.", icon: "factory", image: "/photos/brand/install-array.jpg" },
      { title: "EV charging", text: "Grid, solar and hybrid-powered DC fast charging for electric vehicles and fleets. We also supply hybrid and electric vehicles.", icon: "charging-station", image: "/photos/brand/ev-station.jpg" },
      { title: "Street lights and water heaters", text: "Standalone solar lighting for streets and estates, and hot water from the sun.", icon: "lamp", image: "/photos/store/solar-street-light.jpg" },
    ],
    stages: {
      title: "Four stages, one accountable team.", image: { src: "/photos/brand/engineer-rooftop.jpg", alt: "A Sarki Energy engineer surveying a roof for solar" },
      steps: [
        { kicker: "Survey", title: "Roof, load and shading", text: "We log what you draw across a day and check orientation, pitch and shading before quoting." },
        { kicker: "Design", title: "Sized on your day", text: "Array, inverter and battery matched to your evening peak and outage tolerance." },
        { kicker: "Install", title: "Mounting, wiring, protection", text: "Certified mounting, correct cable sizing, surge and earth protection, a labelled board." },
        { kicker: "Handover", title: "Commissioning and training", text: "Performance test, monitoring on your phone, and a walkthrough for the household." },
      ],
    },
    why: {
      title: "The difference shows up after sunset.",
      points: [
        { title: "Quiet nights", text: "No generator noise or fumes. The battery carries the evening." },
        { title: "A bill you can plan", text: "Fuel and tariff swings stop driving your monthly spend." },
        { title: "Cleaner by default", text: "Every kWh from the roof is one the generator didn’t burn." },
      ],
    },
    faqs: [
      { q: "How long does an installation take?", a: "It depends on the size of the system. We give you the dates once the design is approved. Commercial systems are scheduled with you." },
      { q: "What happens when it’s cloudy?", a: "The battery and grid or generator cover the gap. We size for rainy-season output, not brochure figures." },
      { q: "Do you maintain the system?", a: "Yes. Monitoring is set up at handover and maintenance visits can be scheduled." },
    ],
    cta: { title: "Book a site survey. Free for homes.", text: "Send your last electricity bill and what you spend on generator fuel. We size the system on your real load.", primary: { label: "Book a site survey", href: "/quote?service=solar" } },
  },
  {
    slug: "engineering-epc",
    image: { src: "/photos/brand/engineers-switchgear.jpg", alt: "Two Sarki Energy engineers testing a switchboard" },
    title: "Engineering & EPC",
    status: "available",
    hero: {
      title: "Designed, built and run by one team.",
      lead: "Engineering, procurement and construction for energy projects, from the first site study to years of maintenance, so nothing falls between contractors.",
    },
    servicesTitle: "What we take on.",
    services: [
      { title: "Energy audits and assessment", text: "Energy audits, electrical load assessments and detailed feasibility studies.", icon: "gauge", image: "/photos/brand/engineer-rooftop.jpg" },
      { title: "Project advisory", text: "Commercial due diligence, project appraisal and valuation, plus advice on decarbonisation and the energy transition.", icon: "receipt", image: "/photos/brand/warehouse-solar.jpg" },
      { title: "Engineering and design", text: "Detailed designs, specifications and bills of quantities.", icon: "wrench", image: "/photos/brand/engineers-inverter-room.jpg" },
      { title: "EPC project management", text: "Procurement, construction and quality control under one accountable lead.", icon: "hard-hat", image: "/photos/brand/install-roof-crew.jpg" },
      { title: "Electrical installation", text: "Boards, cabling and protection installed and labelled to standard.", icon: "plug", image: "/photos/brand/install-inverter-wall.jpg" },
      { title: "Commissioning and support", text: "Testing, handover, scheduled service and fault response.", icon: "shield-check", image: "/photos/brand/gas-generator.jpg" },
    ],
    stages: { title: "From site to switch-on.", image: { src: "/photos/brand/power-plant.jpg", alt: "Concept image of a Sarki Energy power plant" }, steps: lifecycle },
    why: {
      title: "One contract. One team answering for it.",
      points: [
        { title: "Nothing falls between trades", text: "Design, supply and build sit with the same engineers." },
        { title: "Documented work", text: "Drawings, test results and handover packs for every job." },
        { title: "Here after handover", text: "Maintenance and monitoring from the team that built it." },
      ],
    },
    faqs: [
      { q: "Do you build projects designed by others?", a: "Yes. We review the design first and flag anything we would change before we build." },
      { q: "Do you offer maintenance contracts?", a: "Yes. [confirm: contract terms and response times]." },
      { q: "What size of project do you take on?", a: "From single buildings to industrial sites. [confirm: largest project to date]." },
    ],
    cta: { title: "Tell us what you are building.", text: "Send the site, the drawings if you have them, and your timeline. An engineer replies with next steps.", primary: { label: "Start a project", href: "/quote" } },
  },
  {
    slug: "infrastructure",
    image: { src: "/photos/brand/cng-station.jpg", alt: "Concept image of a Sarki Energy CNG station" },
    title: "Energy infrastructure",
    status: "available",
    hero: {
      title: "Mini-grids, stations, depots and power plants.",
      lead: "We plan, engineer and build the sites that move and make energy: mini-grids, CNG and fuel stations, independent power plants and depots, for owners, investors and communities.",
    },
    servicesTitle: "What we build.",
    services: [
      { title: "Mini-grids", text: "Solar generation, storage and smart-metered distribution for communities and commercial clusters.", icon: "users-three", image: "/photos/brand/mini-grid.jpg" },
      { title: "Independent power plants (IPP)", text: "Captive plants that combine gas engines or turbines, solar and high-voltage switchgear for round-the-clock industrial power.", icon: "factory", image: "/photos/brand/power-plant.jpg" },
      { title: "CNG stations", text: "Mobile daughter stations and fast-fill dispensers for vehicles and fleets.", icon: "gas-can", image: "/photos/brand/cng-refuelling.jpg" },
      { title: "Fuel stations", text: "Retail stations for PMS, AGO and LPG under one canopy.", icon: "gas-pump", image: "/photos/brand/fuel-station.jpg" },
      { title: "LPG plants and depots", text: "Refilling plants, bulk tanks, manifolds, leak detection and fire suppression.", icon: "warehouse", image: "/photos/brand/lpg-station.jpg" },
      { title: "EV charging stations", text: "DC fast-charging hubs powered by the grid, solar or both.", icon: "charging-station", image: "/photos/brand/ev-station.jpg" },
    ],
    stages: { title: "One team from first study to handover.", image: { src: "/photos/brand/battery-container.jpg", alt: "Engineers beside a black Sarki Energy container at a loading depot" }, steps: lifecycle },
    faqs: [
      { q: "Can you build infrastructure for us?", a: "Yes. Send the site, the capacity you need and anything already designed. An engineer replies with next steps." },
      { q: "Have you done this kind of work?", a: "Our engineering team delivers civil and pipeline works for CNG infrastructure, including an ongoing project in Kaduna." },
      { q: "How do I partner on a project?", a: "Tell us about the site or the investment you have in mind and we’ll set up a conversation." },
    ],
    cta: { title: "Have a site or a project in mind?", text: "Tell us where it is and what it needs to do. We reply with next steps.", primary: { label: "Request a quote", href: "/quote?service=infrastructure" } },
  },
  {
    slug: "logistics",
    image: { src: "/photos/brand/tanker-white.jpg", alt: "A white Sarki Energy fuel tanker" },
    title: "Logistics & haulage",
    status: "available",
    hero: {
      title: "Fuel and gas, moved from depot to door.",
      lead: "Haulage, distribution and fleet solutions for PMS, AGO, LPG and CNG, planned around your volumes and your sites.",
    },
    servicesTitle: "What we move and manage.",
    services: [
      { title: "Fuel and gas haulage", text: "Tankers and trucks for PMS, AGO, LPG and CNG, run to safety standards.", icon: "truck", image: "/photos/brand/cng-refuelling.jpg" },
      { title: "Bulk and doorstep delivery", text: "Scheduled fuel and diesel, straight to telecom sites, factories, hotels, hospitals, construction sites and estates.", icon: "road-horizon", image: "/photos/brand/station-dusk.jpg" },
      { title: "Fleet solutions", text: "Fuelling, CNG conversion and energy planning for companies that run their own fleets.", icon: "gauge", image: "/photos/brand/cng-station-white.jpg" },
    ],
    stages: {
      title: "From loading point to delivery note.", image: { src: "/photos/brand/cng-refuelling-wide.jpg", alt: "An engineer refuelling a truck beside a gas dispenser" },
      steps: [
        { kicker: "Request", title: "Product, volume, route", text: "Tell us what you move, how much and between which points." },
        { kicker: "Plan", title: "Price and dates agreed", text: "You see the price and the schedule before anything moves." },
        { kicker: "Move", title: "Loaded and on the road", text: "The right truck for the product, on the agreed day." },
        { kicker: "Deliver", title: "Checked and signed for", text: "Quantities checked on arrival, with a delivery note for your records." },
      ],
    },
    faqs: [
      { q: "Can you deliver fuel to my site?", a: "Yes. Request a quote with the product, quantity and delivery point." },
      { q: "Do you haul other companies’ products?", a: "Tell us the product, volume and route, and we’ll confirm what we can take on." },
    ],
    cta: { title: "Moving fuel or gas?", text: "Tell us your volumes and routes. We reply with a price and a schedule.", primary: { label: "Request a quote", href: "/quote?service=logistics" } },
  },
];

export function getBusinessLine(slug: string) {
  return businessLinePages.find((l) => l.slug === slug);
}
