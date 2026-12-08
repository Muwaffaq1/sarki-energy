// Store catalogue (/store). PLACEHOLDERS: every product, spec and price is [confirm] with Sarki before launch.
// price is in naira. null = "Price on request": it can go in the cart and is sent as an order request,
// not paid online. Only priced items go through Paystack, and the server reads prices from here,
// never from the browser.
import type { IconName } from "@/components/ui/Icon";

export type Audience = "home" | "business";

export type StoreProduct = {
  slug: string;
  name: string;
  audience: Audience;
  group: string;
  summary: string;
  specs: string[];
  price: number | null;
  unit?: string;
  icon: IconName;
};

export const audiences: { id: Audience; label: string; lead: string }[] = [
  { id: "home", label: "For homes", lead: "Solar kits, batteries, cooking gas and smart appliances for the house." },
  { id: "business", label: "For business", lead: "Commercial solar, storage, bulk gas and site equipment." },
];

export const storeProducts: StoreProduct[] = [
  // Homes
  { slug: "home-solar-kit-3kva", name: "Home solar kit, 3 kVA", audience: "home", group: "Solar kits", summary: "Panels, hybrid inverter and lithium battery for lights, fans, TV and a fridge.", specs: ["4 × 450 W panels", "3 kVA hybrid inverter", "5 kWh lithium battery", "Installation quoted separately"], price: null, icon: "solar-panel" },
  { slug: "home-solar-kit-5kva", name: "Home solar kit, 5 kVA", audience: "home", group: "Solar kits", summary: "For homes that also run an air conditioner or a pumping machine.", specs: ["8 × 450 W panels", "5 kVA hybrid inverter", "10 kWh lithium battery", "Installation quoted separately"], price: null, icon: "solar-panel" },
  { slug: "portable-power-station", name: "Portable power station, 1 kWh", audience: "home", group: "Batteries and power stations", summary: "Silent backup for laptops, Wi-Fi, lights and fans. Charges from solar or the grid.", specs: ["1,000 Wh capacity", "Pure sine wave output", "Solar charging input"], price: null, icon: "battery-charging" },
  { slug: "lithium-battery-5kwh", name: "Lithium battery, 5 kWh", audience: "home", group: "Batteries and power stations", summary: "Wall-mounted battery that pairs with most hybrid inverters.", specs: ["5 kWh LiFePO4", "6,000 cycles rated", "Wall mount"], price: null, icon: "battery-charging" },
  { slug: "lpg-cylinder-12kg", name: "Cooking gas, 12.5 kg refill", audience: "home", group: "Cooking gas", summary: "Refill or exchange, delivered to your door.", specs: ["12.5 kg LPG", "Refill or cylinder exchange", "Delivery areas [confirm]"], price: null, icon: "gas-can" },
  { slug: "gas-cooker-kit", name: "Cylinder, regulator and hose kit", audience: "home", group: "Cooking gas", summary: "A new cylinder with a certified regulator and hose.", specs: ["6 kg or 12.5 kg cylinder", "Certified regulator", "Safety hose"], price: null, icon: "shield-check" },
  { slug: "smart-meter", name: "Smart prepaid meter", audience: "home", group: "Smart home", summary: "See what you use and top up from your phone.", specs: ["Single phase", "App top-up", "Installation included [confirm]"], price: null, icon: "gauge" },
  { slug: "smart-switch-pack", name: "Smart switch pack", audience: "home", group: "Smart home", summary: "Schedule and switch off heavy loads from your phone to save battery.", specs: ["4 Wi-Fi switches", "Schedules and timers", "Energy reading per circuit"], price: null, icon: "lightbulb" },
  { slug: "solar-fan", name: "Rechargeable solar fan", audience: "home", group: "Smart appliances", summary: "A standing fan that runs through the night on its own battery.", specs: ["16-inch blades", "Up to 10 hours on battery", "Solar or mains charging"], price: null, icon: "fan" },
  { slug: "dc-fridge", name: "Solar DC fridge", audience: "home", group: "Smart appliances", summary: "Low-draw fridge designed to run straight from a solar battery.", specs: ["150 litres", "12/24 V DC", "Low power draw"], price: null, icon: "snowflake" },

  // Business
  { slug: "commercial-solar-20kw", name: "Commercial solar system, 20 kW", audience: "business", group: "Commercial solar", summary: "Rooftop solar for offices, shops and clinics, sized on your load.", specs: ["20 kWp array", "Three-phase hybrid inverter", "Site survey required"], price: null, icon: "solar-panel" },
  { slug: "bess-100kwh", name: "Battery energy storage, 100 kWh", audience: "business", group: "Energy storage", summary: "Cabinet storage that carries a site through outages and peak tariffs.", specs: ["100 kWh LiFePO4", "Outdoor cabinet", "Remote monitoring"], price: null, icon: "warehouse" },
  { slug: "solar-street-light", name: "Solar street light", audience: "business", group: "Lighting", summary: "All-in-one street light for estates, campuses and roads.", specs: ["60 W LED", "Dusk-to-dawn sensor", "Pole quoted separately"], price: null, icon: "lamp" },
  { slug: "lpg-bulk-supply", name: "Bulk LPG supply", audience: "business", group: "Bulk supply", summary: "Scheduled LPG deliveries for kitchens, hotels and factories with their own storage.", specs: ["By the tonne", "Scheduled deliveries", "Storage assessment available"], price: null, unit: "tonne", icon: "gas-can" },
  { slug: "diesel-bulk-supply", name: "Bulk diesel (AGO)", audience: "business", group: "Bulk supply", summary: "Diesel for generators, plant and fleets, by the tanker load.", specs: ["From 33,000 litres [confirm]", "Scheduled deliveries", "Delivery note per drop"], price: null, unit: "litre", icon: "gas-pump" },
  { slug: "ev-charger-22kw", name: "EV charger, 22 kW", audience: "business", group: "EV charging", summary: "Wall or pedestal charger for fleets and car parks.", specs: ["22 kW AC", "Type 2 connector", "Load management"], price: null, icon: "charging-station" },
];

export function getStoreProduct(slug: string) {
  return storeProducts.find((p) => p.slug === slug);
}

export function formatNaira(amount: number) {
  return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(amount);
}
