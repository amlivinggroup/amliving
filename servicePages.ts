import { ServicePageContent } from "@/types";

export const servicePages: Record<string, ServicePageContent> = {
  buy: {
    slug: "buy",
    division: "AM Estates",
    seoTitle: "Buy Property in Dubai | AM Living Group",
    metaDescription:
      "Buy property in Dubai with one team for search, negotiation, handover, furnishing and management. Ready and off-plan homes across Dubai's best communities.",
    eyebrow: "AM Estates — Buy",
    h1: "Buy property in Dubai with one team for search, negotiation, handover, furnishing and management.",
    heroSubcopy:
      "Most buyers get help finding a property and are on their own for everything after. We stay involved from the first shortlist through handover, furnishing and ongoing management.",
    primaryCta: "Book a Buyer Consultation",
    formType: "buyer",
    whoItsFor: [
      { title: "First-time buyers", description: "Moving from renting to owning in Dubai and want someone to explain the process plainly." },
      { title: "Investors", description: "Building a portfolio and want yield, exit strategy and developer risk assessed properly before committing." },
      { title: "Overseas buyers", description: "Purchasing from the UK, India, Saudi or Europe and need a team that can operate across time zones and currencies." },
    ],
    whatsIncluded: [
      { title: "Requirement mapping", description: "A proper conversation about budget, purpose and timeline before we show you anything." },
      { title: "Area and project shortlist", description: "Curated options that match what you actually asked for, not a mass email blast." },
      { title: "Viewings and virtual tours", description: "In-person or remote, on your schedule." },
      { title: "Negotiation and transaction support", description: "We handle offer strategy, paperwork and legal coordination." },
      { title: "Handover management", description: "Snagging, DEWA, Ejari and utility setup handled for you." },
      { title: "Post-purchase continuity", description: "A direct handoff into furnishing, fit-out or property management if you need it." },
    ],
    howItWorks: [
      { step: "1", title: "Consultation", description: "We understand your budget, purpose and non-negotiables." },
      { step: "2", title: "Requirement mapping", description: "We translate that into a specific search brief." },
      { step: "3", title: "Shortlist", description: "A curated set of areas and projects, not an open-ended portal search." },
      { step: "4", title: "Viewing or virtual tour", description: "See the property in person or remotely." },
      { step: "5", title: "Offer and negotiation", description: "We negotiate on price and terms on your behalf." },
      { step: "6", title: "Legal and transaction support", description: "Contracts, deposits and DLD process managed end to end." },
      { step: "7", title: "Handover", description: "Snagging, utilities and documentation completed." },
      { step: "8", title: "Fit-out, furnishing and management", description: "A direct route into AM Interiors or AM Residences if you need it." },
    ],
    faqs: [
      { question: "Do I need to be in Dubai to buy a property?", answer: "No. We regularly complete purchases for clients based in the UK, India, Saudi Arabia and Europe, using virtual tours, video calls and power of attorney where needed." },
      { question: "Can you help with mortgage or financing?", answer: "Yes. We work with UAE banks and financial brokers and can guide you through mortgage pre-approval alongside your search." },
      { question: "What happens after I complete the purchase?", answer: "You can hand the property straight to AM Interiors for fit-out or furnishing, or to AM Residences for leasing and management — one relationship, no re-briefing a new company." },
    ],
    closingHeadline: "Start with one conversation about what you actually want to buy.",
    closingSubcopy: "No portal spam, no generic listings. A proper requirement conversation first.",
  },

  sell: {
    slug: "sell",
    division: "AM Estates",
    seoTitle: "Sell Your Dubai Property | AM Living Group",
    metaDescription:
      "Sell your Dubai property with accurate pricing, professional marketing and serious buyer access. Free valuation, transaction support included.",
    eyebrow: "AM Estates — Sell",
    h1: "Sell your Dubai property with pricing, positioning and serious buyer access.",
    heroSubcopy:
      "Listing a property everywhere is not a strategy. We price it correctly, market it properly, and put it in front of buyers who are actually ready to transact.",
    primaryCta: "Get a Free Valuation",
    formType: "seller",
    whoItsFor: [
      { title: "Owners ready to sell", description: "You have a clear reason to sell and want it handled properly, not slowly." },
      { title: "Landlords exiting a position", description: "You're ready to release capital from a rental property and reinvest or withdraw it." },
      { title: "Overseas owners", description: "You own in Dubai but live elsewhere and need someone to manage the process locally." },
    ],
    whatsIncluded: [
      { title: "Accurate valuation", description: "Priced against real recent transactions, not wishful comparables." },
      { title: "Price positioning", description: "A strategy for where to list relative to the market, not just a number." },
      { title: "Professional photography and video", description: "The property presented the way a serious buyer expects to see it." },
      { title: "Portal and private outreach", description: "Listed on the major portals plus direct outreach to our investor and buyer database." },
      { title: "Negotiation", description: "We handle offers and counter-offers on your behalf." },
      { title: "Transaction support", description: "NOC, DLD transfer and paperwork managed through to completion." },
    ],
    howItWorks: [
      { step: "1", title: "Valuation", description: "We assess the property against current market data." },
      { step: "2", title: "Marketing plan", description: "Photography, video and positioning agreed with you." },
      { step: "3", title: "Listing and outreach", description: "Portals plus our private buyer and investor network." },
      { step: "4", title: "Viewings and feedback", description: "Managed viewings with honest feedback reported back." },
      { step: "5", title: "Offers and negotiation", description: "We negotiate to get you the best achievable outcome." },
      { step: "6", title: "Transaction and handover", description: "Paperwork, transfer and handover completed." },
    ],
    faqs: [
      { question: "How is my property valued?", answer: "Against comparable recent transactions in your building or community, not asking prices from other listings, which are often inflated." },
      { question: "Can you sell my property if it's currently tenanted?", answer: "Yes — we manage the process around your tenant's lease and rights, and can coordinate viewings accordingly." },
      { question: "Do you handle the legal transfer?", answer: "We coordinate the NOC, DLD transfer appointment and paperwork, working alongside your conveyancer or ours." },
    ],
    closingHeadline: "Get a clear, honest valuation before you decide anything.",
    closingSubcopy: "No inflated numbers to win the listing — a real assessment of what your property is worth today.",
  },

  rent: {
    slug: "rent",
    division: "AM Estates",
    seoTitle: "Rent Property in Dubai | AM Living Group",
    metaDescription:
      "Find a rental home in Dubai with a team that manages viewings, Ejari, negotiation and move-in — not just a listings feed.",
    eyebrow: "AM Estates — Rent",
    h1: "Renting in Dubai, done properly from search to move-in.",
    heroSubcopy:
      "We help tenants find the right home, negotiate fair terms, and get Ejari and move-in handled without the usual back and forth.",
    primaryCta: "Start Your Rental Search",
    formType: "rent",
    whoItsFor: [
      { title: "Relocating professionals", description: "Moving to Dubai for work and need a home sorted quickly and correctly." },
      { title: "Families upgrading", description: "Moving communities for schools, space or lifestyle." },
      { title: "Corporate relocations", description: "HR teams sourcing housing for employees moving to the UAE." },
    ],
    whatsIncluded: [
      { title: "Requirement matching", description: "Budget, community and must-haves mapped before we show you anything." },
      { title: "Viewings", description: "In person or via video for overseas tenants." },
      { title: "Negotiation", description: "On rent, payment terms and included extras." },
      { title: "Ejari and contract support", description: "Tenancy contract registration handled correctly." },
      { title: "Move-in coordination", description: "DEWA, internet and handover inspection arranged." },
    ],
    howItWorks: [
      { step: "1", title: "Requirement call", description: "Budget, community and timeline." },
      { step: "2", title: "Shortlist", description: "Matching properties, not an endless scroll." },
      { step: "3", title: "Viewing", description: "In person or virtual." },
      { step: "4", title: "Negotiation", description: "On rent and terms." },
      { step: "5", title: "Contract and Ejari", description: "Registered correctly, on time." },
      { step: "6", title: "Move-in", description: "DEWA, internet and inspection coordinated." },
    ],
    faqs: [
      { question: "Is there a fee for tenants?", answer: "Standard agency commission applies as per RERA guidelines, confirmed upfront before you commit to a property." },
      { question: "Can you help before I arrive in Dubai?", answer: "Yes — we run video viewings and can secure a property ahead of your arrival, with contracts ready to sign on landing." },
      { question: "What if something breaks after I move in?", answer: "If your landlord uses AM Residences for management, maintenance requests go straight to our Concierge team." },
    ],
    closingHeadline: "Tell us your budget and community, and we'll do the searching.",
    closingSubcopy: "One shortlist that actually fits, not fifty listings that don't.",
  },

  "off-plan": {
    slug: "off-plan",
    division: "AM Estates",
    seoTitle: "Off-Plan Property Investment in Dubai | AM Living Group",
    metaDescription:
      "Off-plan investment in Dubai backed by developer track record analysis, payment plan comparison and exit strategy — not just brochure promises.",
    eyebrow: "AM Estates — Off-Plan",
    h1: "Off-plan investment backed by developer track record, not brochure promises.",
    heroSubcopy:
      "Off-plan can be one of the strongest ways to build Dubai property wealth — if the developer, project and payment plan are assessed properly first.",
    primaryCta: "Speak to an Off-Plan Advisor",
    formType: "off-plan",
    whoItsFor: [
      { title: "First-time off-plan investors", description: "Interested in the payment plan flexibility but want the risks explained plainly." },
      { title: "Repeat investors", description: "Comparing multiple projects and developers and want a second, honest opinion." },
      { title: "Golden Visa applicants", description: "Investing at a level that supports UAE residency eligibility." },
    ],
    whatsIncluded: [
      { title: "Developer track record review", description: "Delivery history, past project quality and financial standing." },
      { title: "Payment plan comparison", description: "Structured against your cash flow, not just the headline percentage." },
      { title: "Construction progress tracking", description: "Regular updates so you know where your project actually stands." },
      { title: "Exit strategy planning", description: "A view on resale potential before and after handover." },
      { title: "Golden Visa eligibility check", description: "Confirmed against current investment thresholds." },
    ],
    howItWorks: [
      { step: "1", title: "Investment brief", description: "Budget, goals and risk appetite." },
      { step: "2", title: "Project shortlist", description: "Filtered by developer quality, not just marketing." },
      { step: "3", title: "Payment plan analysis", description: "Mapped against your actual cash flow." },
      { step: "4", title: "Reservation and SPA", description: "Booking and sale agreement handled correctly." },
      { step: "5", title: "Construction updates", description: "Regular progress reporting through to handover." },
      { step: "6", title: "Handover and exit planning", description: "Resale, lease or hold strategy agreed ahead of completion." },
    ],
    faqs: [
      { question: "What happens if a project is delayed?", answer: "We track construction progress against contractual milestones and escrow releases, and flag any material delay early." },
      { question: "How much deposit is typically required?", answer: "Payment plans vary by developer, typically 10-20% on booking with the balance staged through construction — we compare these for you against each project you're considering." },
      { question: "Can off-plan property qualify for a Golden Visa?", answer: "Depending on the investment value and structure, yes — we confirm current eligibility thresholds as part of the advisory conversation." },
    ],
    closingHeadline: "Compare projects properly before you commit a deposit.",
    closingSubcopy: "Developer track record and payment plan analysis, before the brochure conversation.",
  },

  "property-management": {
    slug: "property-management",
    division: "AM Residences",
    seoTitle: "Dubai Property Management | AM Living Group",
    metaDescription:
      "Property management for Dubai landlords who want rent, reporting and peace of mind. Tenant sourcing, rent collection, inspections and maintenance.",
    eyebrow: "AM Residences — Property Management",
    h1: "Property management for Dubai landlords who want rent, reporting and peace of mind.",
    heroSubcopy:
      "Your property should not become your second job. We handle tenants, rent, inspections and maintenance so you don't have to.",
    primaryCta: "Get a Management Proposal",
    formType: "property-management",
    whoItsFor: [
      { title: "Overseas landlords", description: "You own in Dubai but live elsewhere and need a team on the ground." },
      { title: "Multi-property owners", description: "Managing several units yourself has become unworkable." },
      { title: "Landlords tired of tenant issues", description: "You want rent collected and problems solved without being the first call." },
    ],
    whatsIncluded: [
      { title: "Tenant sourcing", description: "Vetted tenants, properly referenced." },
      { title: "Rent collection", description: "Chased, collected and reported on schedule." },
      { title: "Inspections", description: "Regular property condition checks with photo reporting." },
      { title: "Maintenance coordination", description: "Repairs arranged and managed without you fielding the calls." },
      { title: "Renewals and reporting", description: "Lease renewals handled, owner statements delivered on schedule." },
    ],
    howItWorks: [
      { step: "1", title: "Property assessment", description: "Condition, market rent and positioning reviewed." },
      { step: "2", title: "Package selection", description: "Essential, Professional or Premium — matched to your needs." },
      { step: "3", title: "Tenant sourcing", description: "Marketing, viewings and vetting handled." },
      { step: "4", title: "Ongoing management", description: "Rent, inspections, maintenance and reporting." },
      { step: "5", title: "Renewal or exit", description: "Lease renewal negotiated, or a smooth handover to sale." },
    ],
    packages: [
      {
        name: "Essential",
        description: "For landlords who want the basics handled reliably.",
        features: ["Tenant sourcing", "Lease renewal", "Ejari coordination", "Rent collection reminders", "Basic reporting"],
      },
      {
        name: "Professional",
        description: "Everything in Essential, with active oversight.",
        features: ["Everything in Essential", "Quarterly inspections", "Maintenance coordination", "Tenant communication", "Move-in and move-out support", "Annual rent review"],
      },
      {
        name: "Premium",
        description: "Full-service management for larger or higher-value portfolios.",
        features: ["Everything in Professional", "Owner dashboard", "Annual maintenance contract coordination", "Furnishing and upgrade advice", "Dedicated property manager", "Portfolio reporting"],
      },
    ],
    faqs: [
      { question: "How is rent collection and disbursement handled?", answer: "Rent is collected against the tenancy contract schedule and disbursed to you with a statement, on a regular reporting cycle." },
      { question: "What if a tenant stops paying?", answer: "We follow the formal notice process required under Dubai tenancy law and coordinate legal escalation where needed." },
      { question: "Can I switch from another property manager?", answer: "Yes — we handle the handover, including lease and deposit transfer, with minimal disruption to your tenant." },
    ],
    closingHeadline: "Get a straight answer on what management would cost and include.",
    closingSubcopy: "A proposal built around your property and portfolio, not a generic rate card.",
  },

  "home-management": {
    slug: "home-management",
    division: "AM Concierge",
    seoTitle: "Dubai Home Management | AM Living Group",
    metaDescription:
      "One number for everything your Dubai home needs: AC, plumbing, cleaning, DEWA, internet, emergency repairs and annual maintenance.",
    eyebrow: "AM Concierge — Home Management",
    h1: "One number for everything your Dubai home needs.",
    heroSubcopy:
      "AC servicing, cleaning, repairs, DEWA, internet, emergencies. A home team for everything that happens after move-in.",
    primaryCta: "Request Home Management",
    formType: "home-management",
    whoItsFor: [
      { title: "Homeowners", description: "You own and live in the property and want reliable, on-call support." },
      { title: "Tenants", description: "You're renting and need help coordinating maintenance with your landlord." },
      { title: "Overseas owners", description: "Your Dubai home sits empty for parts of the year and needs regular checks." },
    ],
    whatsIncluded: [
      { title: "AC and electrical", description: "Servicing and repairs from vetted technicians." },
      { title: "Cleaning", description: "Regular or deep cleaning, scheduled around you." },
      { title: "DEWA and internet setup", description: "Utility connection and transfers handled." },
      { title: "Emergency repair", description: "A single number to call when something breaks." },
      { title: "Annual maintenance packages", description: "Preventive care so small issues don't become expensive ones." },
    ],
    howItWorks: [
      { step: "1", title: "Package selection", description: "Move-in Setup, Annual Home Care, Luxury Villa Care or Overseas Owner Care." },
      { step: "2", title: "Home assessment", description: "A quick review of what your property needs." },
      { step: "3", title: "Ongoing service", description: "Scheduled maintenance plus on-call emergency support." },
      { step: "4", title: "Reporting", description: "Confirmation and photos for every job completed." },
    ],
    packages: [
      { name: "Move-in Setup", description: "Getting a new home ready to live in.", features: ["DEWA and internet setup", "Deep clean", "Smart lock and security check", "Furniture assembly", "Snagging walk-through"] },
      { name: "Annual Home Care", description: "Ongoing upkeep for an occupied home.", features: ["Quarterly AC service", "Scheduled cleaning", "Handyman visits", "Pest control", "Priority emergency response"] },
      { name: "Luxury Villa Care", description: "For larger properties with pools, gardens and multiple systems.", features: ["Everything in Annual Home Care", "Pool and garden maintenance", "Smart home support", "Dedicated home manager"] },
      { name: "Overseas Owner Care", description: "For owners who aren't in Dubai year-round.", features: ["Scheduled vacant-property inspections", "Utility monitoring", "Emergency response and reporting", "Pre-arrival preparation before your visits"] },
    ],
    faqs: [
      { question: "How quickly can you respond to an emergency?", answer: "Emergency call-outs (flooding, electrical faults, AC failure) are prioritised same-day wherever possible." },
      { question: "Do you handle DEWA and internet setup for new arrivals?", answer: "Yes — this is included in our Move-in Setup package and can be arranged before you arrive." },
      { question: "Can you manage my home while I'm abroad?", answer: "That's exactly what Overseas Owner Care is built for — scheduled inspections and reporting so your home is looked after in your absence." },
    ],
    closingHeadline: "One team, one number, for everything your home needs after move-in.",
    closingSubcopy: "Tell us what's going on and we'll get the right person on it.",
  },

  "interiors-fit-out": {
    slug: "interiors-fit-out",
    division: "AM Interiors",
    seoTitle: "Interiors and Fit-Out in Dubai | AM Living Group",
    metaDescription:
      "From empty property to finished home. Interior design, fit-out, marble, kitchens, bathrooms and turnkey furnishing in Dubai.",
    eyebrow: "AM Interiors",
    h1: "From empty property to finished home.",
    heroSubcopy:
      "Fit-out, renovation and furnishing handled by one team, from mood board to move-in ready.",
    primaryCta: "Start a Fit-Out Consultation",
    formType: "fit-out",
    whoItsFor: [
      { title: "New buyers", description: "Just completed on a property and need it fitted out and furnished before move-in." },
      { title: "Owners renovating", description: "Upgrading kitchens, bathrooms or living spaces in an existing home." },
      { title: "Landlords", description: "Preparing a property for a higher rental bracket or holiday-home use." },
    ],
    whatsIncluded: [
      { title: "Interior design and space planning", description: "A layout and material plan built around how you'll actually use the space." },
      { title: "Marble, stone and tiling", description: "Sourced directly through our Skyz Stones supply network." },
      { title: "Kitchens and bathrooms", description: "Full renovation, from design through installation." },
      { title: "Lighting and smart home", description: "Fixtures and automation specified and installed." },
      { title: "Turnkey furnishing", description: "Furniture, curtains and styling delivered ready to live in." },
    ],
    howItWorks: [
      { step: "1", title: "Consultation", description: "Understanding the space and your brief." },
      { step: "2", title: "Site visit", description: "Measurements and condition assessment." },
      { step: "3", title: "Mood board", description: "Direction agreed before any material is ordered." },
      { step: "4", title: "Budget and quotation", description: "A clear cost breakdown, no surprises later." },
      { step: "5", title: "Material selection", description: "Stone, tiling, fixtures and furniture confirmed." },
      { step: "6", title: "Execution", description: "Managed on-site through to completion." },
      { step: "7", title: "Handover", description: "A finished, move-in ready home." },
    ],
    faqs: [
      { question: "Can you work to a fixed budget?", answer: "Yes — we scope the project against your budget first and flag any trade-offs before work begins, rather than after." },
      { question: "Do you source materials directly?", answer: "For marble and natural stone, yes — through our own supply network, which typically means better pricing and quality control than a standard contractor." },
      { question: "How long does a typical fit-out take?", answer: "A full apartment fit-out usually runs 6-10 weeks depending on scope; we give you a project-specific timeline before work starts." },
    ],
    closingHeadline: "Tell us what the space needs to become.",
    closingSubcopy: "A proper site visit and quotation before any commitment.",
  },

  "holiday-homes": {
    slug: "holiday-homes",
    division: "AM Holiday Homes",
    seoTitle: "Dubai Holiday Home Management | AM Living Group",
    metaDescription:
      "Turn your Dubai property into a managed holiday home asset. Furnishing, listing, guest management, cleaning and revenue optimisation.",
    eyebrow: "AM Holiday Homes",
    h1: "Turn your Dubai property into a managed holiday home asset.",
    heroSubcopy:
      "DET licensing, furnishing, listing, guest communication, cleaning and pricing — managed so your property earns without becoming a second job.",
    primaryCta: "Estimate My Earnings",
    formType: "holiday-home",
    whoItsFor: [
      { title: "Investors", description: "Bought specifically for short-term rental income and want it managed professionally." },
      { title: "Existing owners", description: "Considering converting a long-term rental into a higher-yield holiday home." },
      { title: "Overseas owners", description: "Want passive income from a Dubai property without being involved day to day." },
    ],
    whatsIncluded: [
      { title: "DET holiday home permit setup", description: "Licensing handled correctly from the start." },
      { title: "Furnishing and photography", description: "Styled and shot to a standard that converts bookings." },
      { title: "Listing creation and pricing strategy", description: "Live across the major platforms with dynamic pricing." },
      { title: "Guest communication", description: "Enquiries, check-in and support handled for you." },
      { title: "Cleaning and maintenance", description: "Turnaround cleaning between every stay." },
      { title: "Monthly reporting", description: "Occupancy, revenue and performance sent on schedule." },
    ],
    howItWorks: [
      { step: "1", title: "Earnings estimate", description: "A realistic revenue projection for your property and location." },
      { step: "2", title: "Licensing and setup", description: "DET permit, furnishing and photography." },
      { step: "3", title: "Listing goes live", description: "Across major short-term rental platforms." },
      { step: "4", title: "Ongoing management", description: "Guests, cleaning, pricing and maintenance handled." },
      { step: "5", title: "Monthly statement", description: "Clear reporting on occupancy and income." },
    ],
    faqs: [
      { question: "Is holiday home rental legal in Dubai?", answer: "Yes, with a DET (Dubai Department of Economy and Tourism) holiday home permit, which we arrange as part of setup." },
      { question: "How is pricing set?", answer: "We use dynamic pricing based on demand, seasonality and comparable listings, adjusted regularly rather than left static." },
      { question: "What's the difference between this and standard leasing?", answer: "Holiday home management typically targets higher gross yield in exchange for more active turnover management — we help you weigh that trade-off against long-term leasing before you decide." },
    ],
    closingHeadline: "Get a realistic estimate of what your property could earn.",
    closingSubcopy: "Not an inflated number to win the listing — a projection based on real comparable performance.",
  },

  "investment-advisory": {
    slug: "investment-advisory",
    division: "AM Global Desk",
    seoTitle: "Dubai Property Investment Advisory | AM Living Group",
    metaDescription:
      "Dubai property investment with research, strategy and execution. Portfolio planning, yield analysis, developer risk review and Golden Visa planning.",
    eyebrow: "AM Global Desk — Investment Advisory",
    h1: "Dubai property investment with research, strategy and execution.",
    heroSubcopy:
      "Property decisions backed by data, not noise — for investors in the UAE, UK, India, Saudi Arabia and Europe.",
    primaryCta: "Speak to Investment Desk",
    formType: "investment-advisory",
    whoItsFor: [
      { title: "First-time Dubai investors", description: "Considering Dubai property and want an honest, data-led starting point." },
      { title: "Portfolio investors", description: "Already own property and want a structured review of performance and next moves." },
      { title: "International investors", description: "Based outside the UAE and need a team that understands cross-border structuring." },
    ],
    whatsIncluded: [
      { title: "Portfolio planning", description: "A property strategy built around your goals and timeline, not a single transaction." },
      { title: "Area and yield comparison", description: "Real rental yield and appreciation data across communities." },
      { title: "Developer risk review", description: "Track record and delivery history assessed before you commit." },
      { title: "Off-plan vs ready analysis", description: "A clear-eyed comparison of both routes for your situation." },
      { title: "Golden Visa property planning", description: "Structuring investment to meet current residency thresholds." },
      { title: "Family office advisory", description: "For larger allocations requiring a more structured approach." },
    ],
    howItWorks: [
      { step: "1", title: "Investment brief", description: "Budget, goals, risk appetite and time horizon." },
      { step: "2", title: "Market and yield analysis", description: "Data-led comparison of areas and property types." },
      { step: "3", title: "Strategy proposal", description: "A specific recommendation, not a generic pitch deck." },
      { step: "4", title: "Execution", description: "Sourcing, negotiation and transaction support." },
      { step: "5", title: "Ongoing portfolio review", description: "Performance tracked and revisited over time." },
    ],
    faqs: [
      { question: "What's a realistic rental yield in Dubai right now?", answer: "It varies significantly by community and property type — this is exactly the kind of area-specific comparison we walk through in the advisory conversation rather than quoting a single headline number." },
      { question: "Do you work with investors who won't visit Dubai in person?", answer: "Yes — a large share of our investment advisory clients operate entirely remotely through AM Global Desk." },
      { question: "Can you help structure investment for Golden Visa eligibility?", answer: "Yes, we confirm current thresholds and structure the investment accordingly as part of the advisory process." },
    ],
    closingHeadline: "Get a property strategy, not just a shortlist of listings.",
    closingSubcopy: "A data-led conversation about what actually fits your goals and risk appetite.",
  },
};

export const servicePageSlugs = Object.keys(servicePages);
