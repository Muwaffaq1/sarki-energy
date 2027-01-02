// FAQ page (Figma Templates → 18 FAQ). Grouped by topic; [confirm] marks facts Sarki must check.
export const faqGroups: { topic: string; title: string; faqs: { q: string; a: string }[] }[] = [
  {
    topic: "Quotes and ordering",
    title: "Getting a price.",
    faqs: [
      { q: "How do I get a quote?", a: "Use Request a quote, or send the same details on WhatsApp. Tell us the product or service, the quantity and the site." },
      { q: "How quickly will you reply?", a: "An engineer reads your request and replies by WhatsApp, phone or email, whichever you chose." },
      { q: "Do I pay anything to get a quote?", a: "No. Quotes are free and there’s no obligation until you accept one. Site visits are free for homes." },
      { q: "How do I pay?", a: "Payment details come with your confirmed quote." },
    ],
  },
  {
    topic: "Fuel and gas",
    title: "Supply and delivery.",
    faqs: [
      { q: "Where do you deliver?", a: "Tell us the delivery point and we confirm coverage and the delivery date with your quote." },
      { q: "What is the minimum order?", a: "It depends on the product and the delivery point. Tell us both, with the quantity you need, and we confirm it with your quote." },
      { q: "Can you deliver on a schedule?", a: "Yes. We plan recurring deliveries around your consumption." },
      { q: "Is LNG available?", a: "Not yet. LNG supply is in development." },
    ],
  },
  {
    topic: "Solar and power",
    title: "Systems and installation.",
    faqs: [
      { q: "Do you visit before quoting?", a: "Yes. We log what you run and check the roof or site before we size anything. Visits are free for homes." },
      { q: "How long does an installation take?", a: "It depends on the size of the system. We give you the dates once the design is approved. Larger systems are scheduled with you." },
      { q: "What warranty do I get?", a: "Equipment warranties depend on the manufacturer and are confirmed with your quote." },
      { q: "Do you maintain systems you didn’t install?", a: "Yes. We inspect the system first and tell you what to fix." },
    ],
  },
  {
    topic: "About Sarki Energy",
    title: "Who you’re working with.",
    faqs: [
      { q: "Where are you based?", a: "Our office is at 9, Zaria Street, Abuja." },
      { q: "Which services are available now?", a: "Fuel and gas supply, solar and power systems, engineering and EPC, energy infrastructure, and logistics and haulage. Anything still in development, like the SarkiEnergy app, is labelled on its page." },
      { q: "Do you work with partners?", a: "Yes, on stations, supply and projects. See Partners." },
    ],
  },
];
