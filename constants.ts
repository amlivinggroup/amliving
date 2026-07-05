export const SITE = {
  name: "AM Living Group",
  parentEntity: "AM Holdings Ltd",
  tagline: "Dubai property, managed under one roof.",
  phone: "+971 4 000 0000",
  whatsapp: "971500000000", // digits only, no + — used to build wa.me links
  email: "hello@amlivinggroup.com",
  address: "Business Bay, Dubai, United Arab Emirates",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://amlivinggroup.com",
};

export function whatsappLink(prefilledMessage?: string) {
  const base = `https://wa.me/${SITE.whatsapp}`;
  return prefilledMessage ? `${base}?text=${encodeURIComponent(prefilledMessage)}` : base;
}

export const MAIN_NAV = [
  {
    label: "Buy",
    href: "/buy",
    children: [
      { label: "Buy Property", href: "/buy" },
      { label: "Off-Plan Investment", href: "/off-plan" },
      { label: "Browse Properties", href: "/properties" },
    ],
  },
  { label: "Sell", href: "/sell" },
  { label: "Rent", href: "/rent" },
  {
    label: "Manage",
    href: "/property-management",
    children: [
      { label: "Property Management", href: "/property-management" },
      { label: "Home Management", href: "/home-management" },
      { label: "Holiday Homes", href: "/holiday-homes" },
    ],
  },
  { label: "Interiors & Fit-Out", href: "/interiors-fit-out" },
  { label: "Investment Advisory", href: "/investment-advisory" },
  {
    label: "Insights",
    href: "/area-guides",
    children: [
      { label: "Area Guides", href: "/area-guides" },
      { label: "Developers", href: "/developers" },
      { label: "Market Reports", href: "/market-reports" },
      { label: "Insights", href: "/insights" },
    ],
  },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_GROUPS = [
  {
    title: "AM Living Group",
    links: [
      { label: "Buy", href: "/buy" },
      { label: "Sell", href: "/sell" },
      { label: "Rent", href: "/rent" },
      { label: "Off-Plan", href: "/off-plan" },
      { label: "Property Management", href: "/property-management" },
      { label: "Home Management", href: "/home-management" },
      { label: "Interiors & Fit-Out", href: "/interiors-fit-out" },
      { label: "Holiday Homes", href: "/holiday-homes" },
      { label: "Investment Advisory", href: "/investment-advisory" },
    ],
  },
  {
    title: "Our Divisions",
    links: [
      { label: "AM Estates", href: "/buy" },
      { label: "AM Residences", href: "/property-management" },
      { label: "AM Concierge", href: "/home-management" },
      { label: "AM Interiors", href: "/interiors-fit-out" },
      { label: "AM Holiday Homes", href: "/holiday-homes" },
      { label: "AM Global Desk", href: "/investment-advisory" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About AM Living Group", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
      { label: "Book a Consultation", href: "/book-consultation" },
      { label: "Client Portal", href: "/client-portal" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Area Guides", href: "/area-guides" },
      { label: "Developers", href: "/developers" },
      { label: "Market Reports", href: "/market-reports" },
      { label: "Insights", href: "/insights" },
    ],
  },
];

export const COMPLIANCE_PLACEHOLDERS = {
  tradeLicence: "Trade Licence No. [PENDING]",
  rera: "RERA Registration No. [PENDING]",
  orn: "ORN [PENDING]",
  dld: "DLD Permit No. [PENDING]",
};
