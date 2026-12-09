// Therapy names, durations and prices. Shared by the Pricing page and the Book a session pop-up, so both always match.
// Reference prices: confirm with the client before launch.

export type Therapy = { name: string; duration: string; price: string };

export const REFLEXOLOGY: Therapy[] = [
  { name: "Foot Reflexology", duration: "45 minutes", price: "₹1,000" },
  { name: "Foot Reflexology", duration: "60 minutes", price: "₹1,300" },
  { name: "Foot Reflexology (45 min) + Back & Shoulder (15 min)", duration: "60 minutes", price: "₹1,300" },
  { name: "Foot Reflexology (45 min) + Back, Arm & Shoulder (30 min)", duration: "75 minutes", price: "₹1,600" },
  {
    name: "Foot Reflexology (45 min) + Back, Arm, Shoulder, Hand, Head & Neck (45 min)",
    duration: "90 minutes",
    price: "₹1,900",
  },
];

export const HYDROGEN: Therapy[] = [
  { name: "Molecular Hydrogen Therapy", duration: "45 minutes", price: "₹999" },
  { name: "Molecular Hydrogen Therapy", duration: "60 minutes", price: "₹1,299" },
  { name: "Foot Reflexology + Molecular Hydrogen Therapy", duration: "45 minutes", price: "₹2,000" },
  { name: "Foot Reflexology + Molecular Hydrogen Therapy", duration: "60 minutes", price: "₹2,500" },
];

export const SCREENING: Therapy = { name: "Intelligent Wellness Screening", duration: "5–10 minutes", price: "₹250" };

// The booking pop-up lists the therapies in the same order as the Pricing page, in groups, as "Name — 45 min — ₹1,000".
// The "(45 min)" parts of the longer names are dropped here to keep each line short; the duration is shown after the name.
const line = (item: Therapy) =>
  `${item.name.replace(/ \(\d+ min\)/g, "")} — ${item.duration.replace(" minutes", " min")} — ${item.price}`;

export const THERAPY_GROUPS: { label: string; options: string[] }[] = [
  { label: "Foot Reflexology", options: REFLEXOLOGY.map(line) },
  { label: "Molecular Hydrogen Therapy", options: HYDROGEN.map(line) },
  { label: "Intelligent Wellness Screening", options: [line(SCREENING)] },
];
