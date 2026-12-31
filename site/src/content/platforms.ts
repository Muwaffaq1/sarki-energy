// Platforms page (/platforms), from Sarki's company profile (SEL Profile.pdf, 31 Dec 2026).
// The profile's worked repayment example (naira a month) is left out: it reads as a price. [confirm] before publishing it.
export const platformsHero = {
  eyebrow: "Platforms",
  title: "Tools that make energy easier to plan and share.",
  lead: "Alongside project delivery, we’re building digital platforms that make distributed energy planning faster, clearer and more bankable.",
  image: { src: "/photos/brand/mini-grid.jpg", alt: "Solar panels and a Sarki Energy container powering a village" },
};

export const copower = {
  title: "Three ways a community can own its power.",
  lead: "CoPower Network connects communities, capital and clean-energy infrastructure. Pick the model that fits the money available today.",
  models: [
    {
      name: "Collective ownership",
      line: "Funded and managed by the community",
      upfront: "Members contribute",
      owner: "The community, from day one",
      points: ["Democratic cooperative governance", "Direct dividends and tariff savings", "Self-funded operations and maintenance"],
    },
    {
      name: "Investor-financed",
      line: "Build, operate, recover, transfer",
      upfront: "An investor pays",
      owner: "Transfers to the community",
      points: ["A third-party operator runs the system", "Capital recovered through a structured tariff", "Long-term community equity"],
    },
    {
      name: "Energy as a service",
      line: "Works like a utility",
      upfront: "Nothing from the community",
      owner: "The provider",
      points: ["Pay only for the power you use", "Provider handles operation and repairs", "Flexible subscription"],
    },
  ],
  sharing: {
    title: "You pay for the capacity you reserve.",
    text: "Repayments are split by reserved capacity, so a home that reserves half a kilowatt pays a smaller share than a shop that reserves two. The electricity each member uses is metered and billed separately.",
    shares: [
      { name: "Household A", capacity: "0.5 kW", share: 14.3 },
      { name: "Household B", capacity: "1.0 kW", share: 28.6 },
      { name: "Business C", capacity: "2.0 kW", share: 57.1 },
    ],
    note: "Example: a 3.5 kW system shared by three members.",
  },
};

export const planning = {
  title: "Data and design for planners.",
  tools: [
    { name: "bearings.ng", text: "An AI-powered platform for site assessment, hybrid system design and proposal generation across Nigeria." },
    { name: "energybase.ng", text: "A Nigerian data platform that brings energy, infrastructure and market data together to guide planning and investment." },
  ],
};
