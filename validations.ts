import { z } from "zod";

/** Fields shared by every lead form on the site. */
const baseFields = {
  name: z.string().min(2, "Enter your full name"),
  phone: z.string().min(7, "Enter a valid phone number"),
  whatsapp: z.string().optional(),
  email: z.string().email("Enter a valid email address"),
  message: z.string().optional(),
  whatsappConsent: z
    .boolean()
    .refine((v) => v === true, { message: "Please confirm you're happy for us to contact you" }),
  sourcePage: z.string().optional(),
  utmSource: z.string().optional(),
  utmMedium: z.string().optional(),
  utmCampaign: z.string().optional(),
};

export const generalEnquirySchema = z.object({
  ...baseFields,
  serviceInterest: z.string().optional(),
});

export const buyerEnquirySchema = z.object({
  ...baseFields,
  budget: z.string().min(1, "Select a budget range"),
  purpose: z.enum(["live-in", "investment", "holiday-home", "resale"]),
  preferredArea: z.string().min(1, "Tell us your preferred area"),
  paymentMethod: z.enum(["cash", "mortgage"]),
  timeline: z.string().min(1, "Select a timeline"),
});

export const sellerValuationSchema = z.object({
  ...baseFields,
  propertyLocation: z.string().min(1, "Enter the property location"),
  buildingCommunity: z.string().min(1, "Enter the building or community"),
  propertyType: z.string().min(1, "Select a property type"),
  bedrooms: z.string().min(1, "Select number of bedrooms"),
  sizeSqft: z.string().min(1, "Enter the property size"),
  occupancy: z.enum(["vacant", "tenanted", "owner-occupied"]),
  expectedPrice: z.string().optional(),
  urgency: z.enum(["immediate", "3-months", "6-months", "exploring"]),
});

export const rentEnquirySchema = z.object({
  ...baseFields,
  preferredArea: z.string().min(1, "Tell us your preferred area"),
  budget: z.string().min(1, "Select a monthly/annual budget"),
  bedrooms: z.string().min(1, "Select number of bedrooms"),
  moveInDate: z.string().min(1, "Select a move-in timeframe"),
});

export const offPlanEnquirySchema = z.object({
  ...baseFields,
  budget: z.string().min(1, "Select a budget range"),
  preferredArea: z.string().optional(),
  paymentPlanPreference: z.string().optional(),
  goldenVisaInterest: z.boolean().optional(),
  timeline: z.string().min(1, "Select a timeline"),
});

export const propertyManagementSchema = z.object({
  ...baseFields,
  numberOfProperties: z.string().min(1, "Select number of properties"),
  locations: z.string().min(1, "Tell us the property locations"),
  currentStatus: z.enum(["rented", "vacant"]),
  rentalTerm: z.enum(["short-term", "long-term", "both"]),
  needsFurnishing: z.boolean().optional(),
  expectedMonthlyRent: z.string().optional(),
});

export const homeManagementSchema = z.object({
  ...baseFields,
  propertyType: z.string().min(1, "Select a property type"),
  packageInterest: z.enum([
    "move-in-setup",
    "annual-home-care",
    "luxury-villa-care",
    "overseas-owner-care",
    "not-sure",
  ]),
  urgency: z.enum(["emergency", "this-week", "this-month", "planning-ahead"]),
});

export const fitOutSchema = z.object({
  ...baseFields,
  propertyType: z.string().min(1, "Select a property type"),
  scope: z.enum(["full-fit-out", "partial-renovation", "furnishing-only", "not-sure"]),
  budgetRange: z.string().min(1, "Select a budget range"),
  timeline: z.string().min(1, "Select a timeline"),
});

export const holidayHomeSchema = z.object({
  ...baseFields,
  propertyLocation: z.string().min(1, "Enter the property location"),
  bedrooms: z.string().min(1, "Select number of bedrooms"),
  season: z.enum(["peak", "off-peak", "year-round"]).optional(),
  expectedOccupancyPct: z.string().optional(),
  nightlyRateAed: z.string().optional(),
});

export const investmentAdvisorySchema = z.object({
  ...baseFields,
  investmentBudget: z.string().min(1, "Select an investment budget"),
  paymentMethod: z.enum(["cash", "mortgage"]),
  targetYieldPct: z.string().optional(),
  timeHorizon: z.enum(["short-term", "medium-term", "long-term"]),
  riskAppetite: z.enum(["conservative", "balanced", "aggressive"]),
  preferredPropertyType: z.string().optional(),
  goldenVisaInterest: z.boolean().optional(),
  countryOfResidence: z.string().min(1, "Enter your country of residence"),
});

export const careerApplicationSchema = z.object({
  name: z.string().min(2, "Enter your full name"),
  phone: z.string().min(7, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email address"),
  currentCompany: z.string().optional(),
  yearsExperience: z.string().optional(),
  mainArea: z.string().optional(),
  monthlyDealVolume: z.string().optional(),
  languages: z.string().optional(),
  reraCertified: z.enum(["yes", "no"]).optional(),
  expectedCommission: z.string().optional(),
  roleAppliedFor: z.string().min(1, "Select a role"),
  whyAmLiving: z.string().min(10, "Tell us briefly why you'd like to join"),
  cvUrl: z.string().optional(),
  sourcePage: z.string().optional(),
});

export const consultationBookingSchema = z.object({
  ...baseFields,
  serviceInterest: z.string().min(1, "Select what you'd like to discuss"),
  preferredDate: z.string().min(1, "Select a preferred date"),
  preferredTime: z.string().min(1, "Select a preferred time"),
});

export type FormType =
  | "general"
  | "buyer"
  | "seller"
  | "rent"
  | "off-plan"
  | "property-management"
  | "home-management"
  | "fit-out"
  | "holiday-home"
  | "investment-advisory"
  | "career"
  | "consultation";

export const schemaByFormType: Record<FormType, z.ZodTypeAny> = {
  general: generalEnquirySchema,
  buyer: buyerEnquirySchema,
  seller: sellerValuationSchema,
  rent: rentEnquirySchema,
  "off-plan": offPlanEnquirySchema,
  "property-management": propertyManagementSchema,
  "home-management": homeManagementSchema,
  "fit-out": fitOutSchema,
  "holiday-home": holidayHomeSchema,
  "investment-advisory": investmentAdvisorySchema,
  career: careerApplicationSchema,
  consultation: consultationBookingSchema,
};
