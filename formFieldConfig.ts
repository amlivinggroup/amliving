export type FieldConfig = {
  name: string;
  label: string;
  type: "text" | "select" | "textarea" | "checkbox";
  options?: string[];
  placeholder?: string;
  required?: boolean;
};

/** Extra (form-specific) fields rendered after the shared Name/Phone/Email block. */
export const EXTRA_FIELDS: Record<string, FieldConfig[]> = {
  general: [{ name: "serviceInterest", label: "What can we help with?", type: "text", placeholder: "e.g. Buying an apartment in Dubai Marina" }],

  buyer: [
    { name: "budget", label: "Budget (AED)", type: "select", options: ["Under 1M", "1M - 2M", "2M - 5M", "5M - 10M", "10M+"] },
    { name: "purpose", label: "Purpose", type: "select", options: ["live-in", "investment", "holiday-home", "resale"] },
    { name: "preferredArea", label: "Preferred area", type: "text", placeholder: "e.g. Dubai Marina, Downtown" },
    { name: "paymentMethod", label: "Cash or mortgage?", type: "select", options: ["cash", "mortgage"] },
    { name: "timeline", label: "Timeline", type: "select", options: ["Immediately", "1-3 months", "3-6 months", "Just exploring"] },
  ],

  seller: [
    { name: "propertyLocation", label: "Property location", type: "text" },
    { name: "buildingCommunity", label: "Building / community", type: "text" },
    { name: "propertyType", label: "Property type", type: "select", options: ["Apartment", "Villa", "Townhouse", "Penthouse", "Commercial"] },
    { name: "bedrooms", label: "Bedrooms", type: "select", options: ["Studio", "1", "2", "3", "4", "5+"] },
    { name: "sizeSqft", label: "Size (sqft)", type: "text" },
    { name: "occupancy", label: "Current occupancy", type: "select", options: ["vacant", "tenanted", "owner-occupied"] },
    { name: "expectedPrice", label: "Expected price (optional)", type: "text" },
    { name: "urgency", label: "Urgency", type: "select", options: ["immediate", "3-months", "6-months", "exploring"] },
  ],

  rent: [
    { name: "preferredArea", label: "Preferred area", type: "text" },
    { name: "budget", label: "Annual budget (AED)", type: "select", options: ["Under 60k", "60k - 100k", "100k - 150k", "150k - 250k", "250k+"] },
    { name: "bedrooms", label: "Bedrooms", type: "select", options: ["Studio", "1", "2", "3", "4+"] },
    { name: "moveInDate", label: "Move-in timeframe", type: "select", options: ["Immediately", "Within a month", "1-3 months", "Just exploring"] },
  ],

  "off-plan": [
    { name: "budget", label: "Budget (AED)", type: "select", options: ["Under 1M", "1M - 2M", "2M - 5M", "5M+"] },
    { name: "preferredArea", label: "Preferred area (optional)", type: "text" },
    { name: "paymentPlanPreference", label: "Payment plan preference (optional)", type: "text" },
    { name: "timeline", label: "Timeline", type: "select", options: ["Ready to reserve", "1-3 months", "3-6 months", "Just exploring"] },
  ],

  "property-management": [
    { name: "numberOfProperties", label: "Number of properties", type: "select", options: ["1", "2-3", "4-10", "10+"] },
    { name: "locations", label: "Property location(s)", type: "text" },
    { name: "currentStatus", label: "Currently", type: "select", options: ["rented", "vacant"] },
    { name: "rentalTerm", label: "Rental term", type: "select", options: ["short-term", "long-term", "both"] },
    { name: "expectedMonthlyRent", label: "Expected monthly rent (optional)", type: "text" },
  ],

  "home-management": [
    { name: "propertyType", label: "Property type", type: "select", options: ["Apartment", "Villa", "Townhouse"] },
    { name: "packageInterest", label: "Package interest", type: "select", options: ["move-in-setup", "annual-home-care", "luxury-villa-care", "overseas-owner-care", "not-sure"] },
    { name: "urgency", label: "Urgency", type: "select", options: ["emergency", "this-week", "this-month", "planning-ahead"] },
  ],

  "fit-out": [
    { name: "propertyType", label: "Property type", type: "select", options: ["Apartment", "Villa", "Townhouse", "Commercial"] },
    { name: "scope", label: "Scope", type: "select", options: ["full-fit-out", "partial-renovation", "furnishing-only", "not-sure"] },
    { name: "budgetRange", label: "Budget range (AED)", type: "select", options: ["Under 50k", "50k - 150k", "150k - 400k", "400k+"] },
    { name: "timeline", label: "Timeline", type: "select", options: ["Immediately", "1-3 months", "3-6 months", "Just exploring"] },
  ],

  "holiday-home": [
    { name: "propertyLocation", label: "Property location", type: "text" },
    { name: "bedrooms", label: "Bedrooms", type: "select", options: ["Studio", "1", "2", "3", "4+"] },
    { name: "season", label: "Season focus (optional)", type: "select", options: ["peak", "off-peak", "year-round"] },
    { name: "expectedOccupancyPct", label: "Expected occupancy % (optional)", type: "text" },
    { name: "nightlyRateAed", label: "Target nightly rate AED (optional)", type: "text" },
  ],

  "investment-advisory": [
    { name: "investmentBudget", label: "Investment budget (AED)", type: "select", options: ["Under 1M", "1M - 5M", "5M - 10M", "10M+"] },
    { name: "paymentMethod", label: "Cash or mortgage?", type: "select", options: ["cash", "mortgage"] },
    { name: "targetYieldPct", label: "Target yield % (optional)", type: "text" },
    { name: "timeHorizon", label: "Time horizon", type: "select", options: ["short-term", "medium-term", "long-term"] },
    { name: "riskAppetite", label: "Risk appetite", type: "select", options: ["conservative", "balanced", "aggressive"] },
    { name: "preferredPropertyType", label: "Preferred property type (optional)", type: "text" },
    { name: "countryOfResidence", label: "Country of residence", type: "text" },
  ],

  consultation: [
    { name: "serviceInterest", label: "What would you like to discuss?", type: "select", options: ["Buying", "Selling", "Renting", "Off-Plan Investment", "Property Management", "Home Management", "Interiors & Fit-Out", "Holiday Homes", "Investment Advisory"] },
    { name: "preferredDate", label: "Preferred date", type: "text", placeholder: "DD/MM/YYYY" },
    { name: "preferredTime", label: "Preferred time", type: "select", options: ["Morning", "Afternoon", "Evening"] },
  ],
};

export const FORM_TITLES: Record<string, string> = {
  general: "General Enquiry",
  buyer: "Buyer Enquiry",
  seller: "Seller Valuation Request",
  rent: "Rental Enquiry",
  "off-plan": "Off-Plan Investment Enquiry",
  "property-management": "Property Management Enquiry",
  "home-management": "Home Management Request",
  "fit-out": "Fit-Out Consultation Request",
  "holiday-home": "Holiday Home Revenue Estimate",
  "investment-advisory": "Investment Desk Enquiry",
  consultation: "Book a Private Consultation",
};
