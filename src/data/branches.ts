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
  // Optional: a second phone number for the branch.
  phone2?: string;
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

export const BRANCHES: Branch[] = [
  {
    ...branch("Tirupati"),
    address: "Foot Care, 18-1-33, 2nd Floor, K.T. Road, Near Annarao Circle, Beside Bank of Baroda, Tirupati - 517501, Andhra Pradesh.",
    phone: "+91 99634 71666",
    phone2: "+91 99634 72666",
    email: "tirupati@thefootcare.in",
    mapUrl: "https://maps.app.goo.gl/fNABttB2tWdSnvFV8?g_st=aw",
  },
  {
    ...branch("Tadepalli"),
    address: "Foot Care, 1st Floor, PR Heights, # 12-459/4, Bypass Road, Opp. Manipal Hospital Road, Tadepalli, Andhra Pradesh.",
    phone: "+91 88971 82277",
    phone2: "+91 88971 83377",
    mapUrl: "https://maps.app.goo.gl/6a4QDUSFY2c1vLUDA?g_st=aw",
  },
  {
    ...branch("Guntur"),
    address: "Foot Care, Dr. Kalyan Building, #5-80-40, 5th Floor, 1st Lane, Ashok Nagar, Lakshmipuram, Guntur - 522002, Andhra Pradesh.",
    phone: "+91 88973 54446",
    phone2: "+91 88973 54447",
    mapUrl: "https://www.google.com/maps?q=16.309547424316406,80.42930603027344&z=17&hl=en",
  },
  {
    ...branch("Bhimavaram"),
    address: "Foot Care, # 27-11-78, 3rd Floor, Old BJP Office Road, Juvvalapalem Road, Bhimavaram, Andhra Pradesh - 534202",
    mapUrl: "https://maps.app.goo.gl/cpKYNMTNaCtsc4Yi8?g_st=aw",
  },
];
