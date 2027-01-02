// Home page content, matching Figma (Templates → 01 Home, desktop 22:4 / mobile 22:625).
// Shaped like the future CMS collections so it can move into Payload without changing the components.
// Anything marked [confirm] must be checked with Sarki before launch (see design-system/copy/copy-deck.md).
import { storeOpen } from "./store-status";
import type { IconName } from "@/components/ui/Icon";
import type { Capability } from "@/components/ui/Status";

export const contact = {
  address: "9, Zaria Street, Abuja 900247",
  phone: "0814 736 3336",
  phoneHref: "tel:+2348147363336",
  email: "info@sarkienergy.com",
  // [confirm] that the main line takes WhatsApp messages.
  whatsappHref: "https://wa.me/2348147363336",
};

// Homepage copy follows https://sarkii.netlify.app/ (client direction, 24 Nov 2026), set in the Sarki design system.
export const hero = {
  // Four short pieces: one per line on phones, two per line from tablet up. The small photo sits after the second.
  title: ["We make", "energy", "work better", "for you."],
  titleImage: "/photos/brand/warehouse-solar.jpg",
  lead: "We meet the energy needs of people and organisations efficiently, and build the systems that make it possible.",
  // Sarki's own concept image of a station at dusk; the network is still in development.
  image: { src: "/photos/brand/station-dusk.jpg", alt: "Concept image of a Sarki Energy station at dusk" },
};

// Our business: two large photos, then three. Every line is offered today (Sarki, 31 Dec 2026).
export const businessAreas: { title: string; text: string; href: string; image: string }[] = [
  { title: "Fuel supply & trading", text: "PMS, AGO, ATK, LPG and CNG, in bulk and on schedule.", href: "/business/oil-gas-trading", image: "/photos/brand/cng-refuelling.jpg" },
  { title: "Power & renewables", text: "Solar, battery storage and hybrid systems, sized on the load you run.", href: "/business/power-renewables", image: "/photos/brand/home-solar.jpg" },
  { title: "Engineering & EPC", text: "Design, build, commissioning and maintenance by one accountable team.", href: "/business/engineering-epc", image: "/photos/brand/engineers-switchgear.jpg" },
  { title: "Energy infrastructure", text: "Mini-grids, CNG stations, fuel stations, IPP and depots.", href: "/business/infrastructure", image: "/photos/brand/power-plant.jpg" },
  { title: "Logistics & haulage", text: "Moving fuel and gas from depot to door.", href: "/business/logistics", image: "/photos/brand/tanker-white.jpg" },
];

// Featured works slider: the project cards below, with a link to all projects.
export const featuredWork = { link: { label: "See all projects", href: "/projects" } };

export const appBand = {
  name: "SarkiEnergy App",
  title: "Your energy services, within reach.",
  image: { src: "/photos/brand/app-screens.jpg", alt: "The SarkiEnergy app: wallet balance, energy breakdown and savings goals" },
  body: "Order products and cooking gas, pay for electricity, track your usage and control your smart appliances, all in one app.",
  primary: { label: "About the app", href: "/senergy" },
};

export const store = {
  title: "Have it all. And more.",
  body: "Energy products, smart appliances and everyday essentials, in one store.",
  // Appliances showcase on the homepage. Products are placeholders [confirm] (content/store.ts).
  showcase: ["solar-fan", "dc-fridge", "portable-power-station", "smart-switch-pack"],
  categories: ["Solar kits", "Batteries and power stations", "Smart home", "Smart appliances"],
};

export const support = {
  title: "From first message to long-term support.",
  text: "One accountable team at every stage, with progress you can follow in your dashboard.",
  primary: { label: "Talk with our team", href: "/contact" },
};

export const audiences: { title: string; text: string; icon: IconName; href: string }[] = [
  { title: "Homeowner", text: "Solar, LPG and backup power", icon: "house", href: "/for/homeowners" },
  { title: "Business", text: "Reliable power and fuel for operations", icon: "storefront", href: "/for/businesses" },
  { title: "Industrial customer", text: "Bulk fuel, gas and large-scale power", icon: "factory", href: "/for/industrial" },
  { title: "Filling station", text: "Supply, equipment and station development", icon: "gas-pump", href: "/for/filling-stations" },
  { title: "Fleet operator", text: "Fuel supply, CNG and EV charging", icon: "truck", href: "/for/fleets" },
  { title: "Institution", text: "Schools, hospitals and public buildings", icon: "graduation-cap", href: "/for/institutions" },
  { title: "Energy company", text: "Bulk supply, infrastructure and services", icon: "building-office", href: "/for/energy-companies" },
  { title: "Government or development partner", text: "Energy access and public infrastructure", icon: "road-horizon", href: "/for/government" },
];

export const whoWeAre = {
  title: "An integrated energy company, built for Nigeria’s real energy problems.",
  body: "Sarki Energy Limited supplies fuel and gas, designs and installs power systems, and builds the infrastructure that connects them. We combine engineering, energy supply and technology so homes, businesses, industry and institutions get energy they can rely on.",
  // [confirm] with Sarki.
  today: [
    "Fuel and LPG supply",
    "Solar, battery and hybrid power systems",
    "Energy audits and advisory",
    "Engineering, installation and maintenance",
    "CNG infrastructure works",
  ],
  image: { src: "/photos/brand/engineers-inverter-room.jpg", alt: "Two Sarki Energy engineers checking an inverter room" },
};

// Statuses are [confirm with Sarki before launch].
export const businessLines: {
  title: string;
  status: Capability;
  services: string;
  link: string;
  href: string;
  image?: string;
  icon: IconName;
}[] = [
  { title: "Oil & gas trading", status: "available", services: "PMS · AGO · ATK · LPG · CNG · Bulk supply", link: "Explore oil & gas trading", href: "/business/oil-gas-trading", image: "/photos/brand/tanker-white.jpg", icon: "gas-pump" },
  { title: "Power & renewables", status: "available", services: "Solar PV · Battery storage · Hybrid systems · Smart homes · EV charging", link: "Explore power & renewables", href: "/business/power-renewables", image: "/photos/brand/warehouse-solar.jpg", icon: "solar-panel" },
  { title: "Engineering & EPC", status: "available", services: "Design · EPC · Installation · Commissioning · O&M · Energy audits", link: "Explore engineering", href: "/business/engineering-epc", image: "/photos/brand/engineers-switchgear.jpg", icon: "hard-hat" },
  { title: "Energy infrastructure", status: "available", services: "Mini-grids · CNG stations · Fuel stations · IPP · Depots", link: "Explore infrastructure", href: "/business/infrastructure", image: "/photos/brand/cng-station.jpg", icon: "warehouse" },
  { title: "Logistics & haulage", status: "available", services: "Fuel and gas haulage · Distribution · Fleet solutions", link: "Explore logistics", href: "/business/logistics", image: "/photos/brand/tanker-white.jpg", icon: "truck" },
];

export const productCategories: {
  title: string;
  text: string;
  icon: IconName;
  href: string;
  link: string;
  products: { name: string; text: string; href: string }[];
}[] = [
  {
    title: "Fuels",
    text: "Petroleum products and gas, bulk and scheduled",
    icon: "gas-pump",
    href: "/products/fuels",
    link: "All fuels",
    products: [
      { name: "Premium Motor Spirit (PMS)", text: "Petrol for vehicles and generators", href: "/products/fuels#pms" },
      { name: "Automotive Gas Oil (AGO)", text: "Diesel for fleets, plant and power", href: "/products/fuels#ago" },
      { name: "Liquefied petroleum gas (LPG)", text: "Cylinders and bulk supply", href: "/products/fuels#lpg" },
      { name: "Compressed natural gas (CNG)", text: "For vehicles and industry", href: "/products/fuels#cng" },
    ],
  },
  {
    title: "Power products",
    text: "Equipment we install and supply",
    icon: "solar-panel",
    href: "/products/power",
    link: "All power products",
    products: [
      { name: "Solar panels", text: "Monocrystalline and bifacial modules", href: "/products/power#solar-panels" },
      { name: "Inverters and batteries", text: "Hybrid inverters, lithium storage", href: "/products/power#inverters-batteries" },
      { name: "Energy storage systems", text: "Commercial and industrial BESS", href: "/products/power#storage" },
      { name: "EV charging and electrical", text: "Chargers, cables, protection", href: "/products/power#ev-charging" },
    ],
  },
  {
    title: "Road materials",
    text: "Coal tar and asphalt for road construction",
    icon: "road-horizon",
    href: "/products/road",
    link: "All road materials",
    products: [
      { name: "Bitumen", text: "Penetration-grade binder for asphalt", href: "/products/road#bitumen" },
      { name: "Asphalt", text: "Hot-mix asphalt for roads and paving", href: "/products/road#asphalt" },
      { name: "Coal tar", text: "Binders and sealants for road surfaces", href: "/products/road#coal-tar" },
      { name: "Emulsions and cutbacks", text: "Prime and tack coats", href: "/products/road#emulsions" },
    ],
  },
];

export const industries: { title: string; text: string; icon: IconName; href: string }[] = [
  { title: "Residential", text: "Homes, estates and communities", icon: "house", href: "/industries/residential" },
  { title: "Commercial", text: "Offices, retail and property", icon: "storefront", href: "/industries/commercial" },
  { title: "Industrial", text: "Factories and processing plants", icon: "factory", href: "/industries/industrial" },
  { title: "Hospitality", text: "Hotels and restaurants", icon: "bed", href: "/industries/hospitality" },
  { title: "Education", text: "Schools and universities", icon: "graduation-cap", href: "/industries/education" },
  { title: "Healthcare", text: "Hospitals, clinics, cold chain", icon: "first-aid-kit", href: "/industries/healthcare" },
  { title: "Transport & mobility", text: "Fuel, CNG, EV charging, fleets", icon: "truck", href: "/industries/transport" },
  { title: "Government & public", text: "Agencies and public infrastructure", icon: "road-horizon", href: "/industries/government" },
  { title: "Energy companies", text: "Supply, infrastructure, services", icon: "building-office", href: "/industries/energy-companies" },
  { title: "Agriculture & mining", text: "Farms, processing and mine sites", icon: "plant", href: "/industries/agriculture-mining" },
  { title: "Construction", text: "Contractors, roads and estates", icon: "hard-hat", href: "/industries/construction" },
];

// Home and commercial photos are Sarki's own installs; the CNG photo is a brand image, not the site itself [confirm]. Figures [confirm].
export const projects: { title: string; text: string; location: string; status: "delivered" | "ongoing"; brief: string; href: string; image: string }[] = [
  { title: "Home solar systems", text: "Inverter, battery and rooftop PV for private homes, from board and inverter mounting to commissioning.", location: "Abuja", status: "delivered", brief: "Photo: installer fixing rails on a tiled roof, late afternoon", href: "/projects/home-solar-systems", image: "/photos/brand/install-roof-crew.jpg" },
  { title: "Commercial rooftop PV", text: "Multi-array rooftop PV with parallel inverter walls and lithium storage for a site running long hours.", location: "Kano", status: "delivered", brief: "Photo: installer fixing rails on a tiled roof, late afternoon", href: "/projects/commercial-rooftop-pv", image: "/photos/brand/install-array.jpg" },
  { title: "CNG infrastructure", text: "Civil and pipeline works for compressed natural gas: trenching, pipe laying and station build-out.", location: "Kaduna", status: "ongoing", brief: "Photo: installer fixing rails on a tiled roof, late afternoon", href: "/projects/cng-infrastructure", image: "/photos/brand/cng-refuelling.jpg" },
];

export const station = {
  title: "The Sarki Energy station.",
  body: "We’re designing a station network that puts every fuel a customer needs under one canopy, with the services that make a stop worth it. Each station will have its own page with products, hours and directions.",
  services: [
    { label: "PMS", icon: "gas-pump" },
    { label: "AGO", icon: "gas-pump" },
    { label: "LPG", icon: "gas-can" },
    { label: "CNG", icon: "flame" },
    { label: "EV charging", icon: "charging-station" },
    { label: "Convenience store", icon: "storefront" },
    { label: "Café", icon: "storefront" },
    { label: "Car wash", icon: "drop-half" },
  ] satisfies { label: string; icon: IconName }[],
  image: "/photos/brand/station-dusk.jpg", // Sarki's concept image
  brief: "Concept render: a Sarki Energy station at dusk, canopy with PMS, AGO and LPG pumps, CNG and EV bays, shop and café.",
};

export const senergy = {
  title: "Energy services, from one app.",
  body: "SEnergy is the digital platform we’re building so you can order energy, book work and keep track of what you use, without a phone call.",
  features: [
    "Order cooking gas and fuel",
    "Request solar installation, maintenance or an energy audit",
    "Pay energy bills",
    "Monitor consumption and energy assets",
  ],
};

export const sustainability: { title: string; text: string; icon: IconName }[] = [
  { title: "Cleaner cooking", text: "Every LPG cylinder we supply can replace firewood or kerosene in a kitchen.", icon: "flame" },
  { title: "Gas for transport", text: "CNG lowers fuel costs and tailpipe emissions for fleets that switch.", icon: "truck" },
  { title: "Solar before generators", text: "Each solar system we commission takes generator hours off the evening.", icon: "sun" },
  { title: "Efficiency first", text: "Audits find wasted energy before anyone buys new equipment.", icon: "gauge" },
];

export const insights: { meta: string; title: string; excerpt: string; href: string }[] = [
  { meta: "Batteries · 4 min", title: "Why your inverter battery dies in a year", excerpt: "Batteries rarely fail on their own. They are killed by deep discharge, heat, and a system never sized for its load.", href: "/insights/why-inverter-batteries-die" },
  { meta: "Solar sizing · 4 min", title: "How many panels do you actually need?", excerpt: "Panels are sized by energy, not by count. Here is the arithmetic an installer should do before quoting you.", href: "/insights/how-many-solar-panels" },
  { meta: "Generators · 4 min", title: "The true cost of your generator", excerpt: "Servicing, depreciation and lost hours put most generators at ₦400–700 per kWh.", href: "/insights/true-cost-of-generators" },
];

// Footer content follows the live site's footer (https://sarkii.netlify.app/), plus a Company column
// so the inner pages stay reachable. Platforms not live yet carry "Soon".
export const footer = {
  company: {
    legalName: "Sarki Energy Limited",
    rc: "RC 9603901",
    address: "9, Zaria Street, Abuja 900247, Nigeria",
  },
  // [confirm] which network the @sarkienergy handle is on, then link it.
  handle: "@sarkienergy",
  columns: [
    {
      title: "Explore",
      links: [
        { label: "Enquiries", href: "/contact" },
        { label: "Partnerships", href: "/partners" },
        { label: "Business opportunities", href: "/partners" },
      ],
    },
    {
      title: "Platforms",
      links: [
        { label: "Store", href: "/store", soon: !storeOpen },
        { label: "SarkiEnergy App", href: "/senergy", soon: true },
        { label: "CoPower Network", href: "/platforms#copower" },
        { label: "bearings.ng", href: "/platforms#planning", soon: true },
        { label: "energybase.ng", href: "/platforms#planning", soon: true },
      ],
    },
    {
      title: "Solutions",
      links: [
        { label: "For homes", href: "/homes" },
        { label: "For business", href: "/business-solutions" },
        { label: "Solar and battery storage", href: "/business/power-renewables" },
        { label: "Fuel and gas supply", href: "/business/oil-gas-trading" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About us", href: "/about" },
        { label: "Our projects", href: "/projects" },
        { label: "Careers", href: "/careers" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ] as { title: string; links: { label: string; href: string; soon?: boolean }[] }[],
  legal: [
    ["Privacy policy", "/legal/privacy"],
    ["Terms of use", "/legal/terms"],
    ["Cookie policy", "/legal/cookies"],
  ] as [string, string][],
};

