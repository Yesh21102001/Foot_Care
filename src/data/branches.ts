// Branch data, shared by the Locations list and the Contact form. Plain data, so both server and client components can use it.

export const SOCIAL_ICONS = {
  facebook: { label: "Facebook", icon: "fab fa-facebook-f" },
  instagram: { label: "Instagram", icon: "fab fa-instagram" },
  youtube: { label: "YouTube", icon: "fab fa-youtube" },
  twitter: { label: "X (Twitter)", icon: "fab fa-twitter" },
  linkedin: { label: "LinkedIn", icon: "fab fa-linkedin-in" },
  whatsapp: { label: "WhatsApp", icon: "fab fa-whatsapp" },
} as const;

export type SocialKey = keyof typeof SOCIAL_ICONS;

export type Branch = {
  name: string;
  country: string;
  state: string;
  address: string;
  phone: string;
  email: string;
  // Optional: a Google Maps link for the branch. If empty, directions are built from the address.
  mapUrl?: string;
  // Optional: the branch's own social pages. Only the links you give are shown.
  social?: Partial<Record<SocialKey, string>>;
};

// The four FOOT CARE branches. Address, phone and email still say "Add ... here": replace them when the client's details arrive.
// The Country and State dropdowns on the Locations page are built from the country and state of each branch below.
const branch = (city: string): Branch => ({
  name: `FOOT CARE ${city}`,
  country: "India",
  state: "Andhra Pradesh",
  address: "Add address here",
  phone: "Add phone here",
  email: "Add email here",
});

export const BRANCHES: Branch[] = [branch("Tirupati"), branch("Tadepalli"), branch("Guntur"), branch("Bhimavaram")];
