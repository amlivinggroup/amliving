export type Property = {
  id: string;
  slug: string;
  title: string;
  type: "Apartment" | "Villa" | "Townhouse" | "Penthouse" | "Commercial";
  status: "Ready" | "Off-Plan";
  purpose: "Buy" | "Rent";
  price: number;
  currency: string;
  location: string;
  community: string;
  developerSlug?: string;
  developerName?: string;
  bedrooms: number;
  bathrooms: number;
  sizeSqft: number;
  completionDate?: string;
  serviceChargeSqft?: number;
  rentalEstimateAed?: number;
  expectedYieldPct?: number;
  paymentPlan?: { booking: string; underConstruction: string; handover: string };
  goldenVisaEligible: boolean;
  lifestyleTags: string[];
  images: string[];
  videoUrl?: string;
  floorPlans?: string[];
  brochureUrl?: string;
  description: string;
  featured?: boolean;
};

export type Developer = {
  slug: string;
  name: string;
  overview: string;
  trackRecord: string;
  strengths: string[];
  risks: string[];
  amView: string;
  heroImage: string;
  logoInitial: string;
};

export type AreaGuide = {
  slug: string;
  name: string;
  overview: string;
  bestFor: string;
  avgPriceRange: { studio: string; oneBed: string; twoBed: string; villa: string };
  rentalYields: { apartments: string; villas: string };
  propertyTypes: string[];
  lifestyle: string;
  transport: string;
  futureGrowth: string;
  risks: string;
  investmentView: string;
  heroImage: string;
};

export type ServicePageContent = {
  slug: string;
  division: string;
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  heroSubcopy: string;
  primaryCta: string;
  formType: string;
  whoItsFor: { title: string; description: string }[];
  whatsIncluded: { title: string; description: string }[];
  howItWorks: { step: string; title: string; description: string }[];
  packages?: { name: string; description: string; features: string[] }[];
  faqs: { question: string; answer: string }[];
  closingHeadline: string;
  closingSubcopy: string;
};
