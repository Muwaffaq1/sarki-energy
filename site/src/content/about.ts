// About page content. Mission, vision, stages and the CEO’s note come from Sarki’s company profile (SEL Profile.pdf, 31 Dec 2026).
import type { IconName } from "@/components/ui/Icon";

export const aboutHero = {
  eyebrow: "About us",
  title: "Building the energy systems behind progress.",
  lead: "Sarki Energy Limited is an integrated energy company headquartered in Abuja, Nigeria. Our products and solutions span renewable energy and the oil and gas value chain.",
  image: { src: "/photos/brand/engineers-inverter-room.jpg", alt: "Two Sarki Energy engineers checking an inverter room" },
};

export const statements = [
  { label: "Mission", text: "To ease people’s affairs through sustainable energy access.", more: "Bridging communities, businesses and institutions to reliable, affordable energy through engineering that is rigorous, innovative and built to last." },
  { label: "Vision", text: "To become one of the most trusted, innovative and integrated energy partners in the global energy market.", more: "Driving economic progress and a cleaner energy transition through reliable fuel and gas distribution, power systems and resilient energy infrastructure." },
];

export const values: { title: string; text: string; icon: IconName }[] = [
  { title: "Technical competence", text: "Certified engineers, proper tools, documented work.", icon: "wrench" },
  { title: "Transparency & quality", text: "Clear quotes, real specs, checked installations.", icon: "shield-check" },
  { title: "Client-centred", text: "Sized on your site and budget, not our stock.", icon: "users-three" },
  { title: "Innovation driven", text: "Research that turns into better systems.", icon: "lightbulb" },
];

/** The four stages of every project. Also used by the business lines that have no stages of their own. */
export const lifecycle = [
  { kicker: "Assess and model", title: "We start on your site", text: "We evaluate the site, its loads and what the project has to do." },
  { kicker: "Engineer and design", title: "Sized to perform", text: "Detailed designs, specifications and bills of quantities, sized for performance, safety and lifecycle cost." },
  { kicker: "Procure and build", title: "One accountable lead", text: "Our EPC team manages procurement, construction and quality control, and keeps scope, schedule and budget together." },
  { kicker: "Commission and support", title: "Long after switch-on", text: "We commission, hand over and support every system so it keeps delivering." },
];

export const ceoNote = {
  title: "Energy is never just a transaction.",
  opening: "There is a deep, quiet comfort in knowing that the essential things in your life are simply taken care of.",
  paragraphs: [
    "Energy is woven into every ordinary, meaningful moment of our days: the calm of a well-lit home at night, the ease of doing daily tasks without interruption, the steady rhythm of a business operating at full stride, and the assurance that a journey will begin and end on schedule. When energy is reliable, it disappears into the background and gives you back something far more valuable: your peace of mind.",
    "We founded Sarki Energy Ltd with a single, unwavering purpose: to replace the daily stress and uncertainty of managing energy with clarity, care and quiet dependability.",
    "To us, energy is never just a transaction. It is a personal responsibility we carry on your behalf. You should never have to carry the constant weight of wondering whether your energy will hold. That weight belongs to us.",
    "Wherever you are in your journey, nurturing a home, growing a business, or building for a community, you can exhale and move forward with confidence. You are in steady, caring hands, and we are honoured to stand beside you every step of the way.",
  ],
  signOff: "With warm regards,",
  name: "Aliyu Sarki Nuhu",
  role: "Chief Executive Officer",
  portrait: "/photos/brand/ceo-aliyu-sarki-nuhu.jpg",
};
