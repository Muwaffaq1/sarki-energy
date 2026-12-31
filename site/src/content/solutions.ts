// /homes and /business-solutions: the two sides of the header switch. Each leads with its own next step.
// Kept short on purpose (client feedback: less information). [confirm] marks claims Sarki must check.
import type { IconName } from "@/components/ui/Icon";
import type { Capability } from "@/components/ui/Status";

export type QuickService = { title: string; text: string; href: string; icon: IconName; status?: Capability };

export const homesPage = {
  eyebrow: "For homes",
  title: "Power, gas and solar for your home.",
  lead: "Top up electricity, order cooking gas, go solar or make your home smart, from one company.",
  image: { src: "/photos/brand/home-solar.jpg", alt: "A family home with rooftop solar and a Sarki Energy battery by the door" },
  action: { label: "Shop for your home", href: "/store?for=home" },
  servicesTitle: "What do you need today?",
  services: [
    { title: "Buy electricity", text: "Top up your prepaid meter from the SarkiEnergy app. Coming soon.", href: "/senergy", icon: "lightning" },
    { title: "Order cooking gas", text: "Weight-checked refills and exchanges, delivered to your door.", href: "/store/lpg-cylinder-12kg", icon: "gas-can" },
    { title: "Solar installation", text: "Panels and batteries sized on what your home runs. Free survey.", href: "/quote?service=solar", icon: "solar-panel" },
    { title: "Smart homes", text: "Smart meters and switches that cut waste and stretch your battery.", href: "/quote?service=smart-home", icon: "lightbulb" },
    { title: "SarkiEnergy app", text: "Order, pay and track your energy from your phone.", href: "/senergy", icon: "device-mobile" },
    { title: "Store", text: "Solar kits, batteries, gas and appliances for the house.", href: "/store?for=home", icon: "shopping-bag" },
  ] satisfies QuickService[],
  cta: { title: "Not sure where to start?", text: "Tell us about your home and what you spend on power. We’ll suggest the simplest fix.", primary: { label: "Talk to us", href: "/contact" } },
};

export const businessPage = {
  eyebrow: "For business",
  title: "Energy supply and infrastructure for business.",
  lead: "Bulk fuel and gas, solar and storage, and the engineering to build and run it, for companies, institutions and government.",
  image: { src: "/photos/brand/battery-container.jpg", alt: "Engineers beside a black Sarki Energy container at a loading depot" },
  action: { label: "See what we supply", href: "#services" },
  servicesTitle: "How we work with business.",
  services: [
    { title: "Bulk supply", text: "Diesel, petrol, LPG and CNG by the tanker load, on a schedule you set.", href: "/quote?service=fuel", icon: "truck", status: "available" },
    { title: "Oil & gas trading", text: "PMS, AGO, ATK, LPG and CNG, priced before you commit.", href: "/business/oil-gas-trading", icon: "gas-pump", status: "available" },
    { title: "Power & renewables", text: "Solar, storage and hybrid systems sized on your load.", href: "/business/power-renewables", icon: "solar-panel", status: "available" },
    { title: "Engineering & EPC", text: "Design, build, commissioning and maintenance by one team.", href: "/business/engineering-epc", icon: "hard-hat", status: "available" },
    { title: "Energy infrastructure", text: "Mini-grids, CNG and fuel stations, IPP and depots.", href: "/business/infrastructure", icon: "warehouse", status: "available" },
    { title: "Logistics & haulage", text: "Fuel and gas haulage, distribution and fleet solutions.", href: "/business/logistics", icon: "road-horizon", status: "available" },
  ] satisfies QuickService[],
  industriesTitle: "Find your industry.",
  cta: { title: "Tell us what your site runs on.", text: "Send the product, the volume or the project. We reply with a price and a plan.", primary: { label: "Request a quote", href: "/quote" } },
};
