import { AreaGuide } from "@/types";

export const areaGuides: AreaGuide[] = [
  {
    slug: "dubai-marina",
    name: "Dubai Marina",
    heroImage: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1600",
    overview:
      "A dense waterfront community of high-rise towers along a man-made marina, popular with young professionals, renters and short-term visitors. One of Dubai's most liquid resale and rental markets.",
    bestFor:
      "Investors seeking rental demand and liquidity, professionals wanting a walkable, amenity-rich lifestyle, and holiday-home operators given strong short-term rental demand.",
    avgPriceRange: {
      studio: "AED 650,000+",
      oneBed: "AED 950,000+",
      twoBed: "AED 1,800,000+",
      villa: "Not applicable — apartment community",
    },
    rentalYields: { apartments: "6-7%", villas: "Not applicable" },
    propertyTypes: ["Apartments", "Penthouses"],
    lifestyle:
      "A walkable promenade lined with restaurants and cafes, direct beach access via a pedestrian bridge, and one of the highest concentrations of short-term rental and tourist activity in Dubai.",
    transport: "Two Dubai Metro stations (DMCC and Sobha Realty) directly serving the community, plus tram and water taxi links.",
    futureGrowth:
      "A mature, largely built-out community — growth here is driven more by renovation and repositioning of older stock than new supply.",
    risks:
      "High supply density means rental rates are sensitive to new competing stock; older towers can carry higher service charges and require closer scrutiny of building management quality.",
    investmentView:
      "Best suited to investors prioritising rental liquidity and short-term rental demand over long-term capital appreciation, which tends to be more moderate here than in newer master communities.",
  },
  {
    slug: "downtown-dubai",
    name: "Downtown Dubai",
    heroImage: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1600",
    overview:
      "Home to the Burj Khalifa and Dubai Mall, Downtown is Dubai's premium urban core — a mix of luxury residential towers, hospitality and retail in one dense, prestige address.",
    bestFor:
      "End-users and investors prioritising prestige address and long-term capital preservation, and corporate relocations wanting a central, high-service location.",
    avgPriceRange: {
      studio: "AED 900,000+",
      oneBed: "AED 1,400,000+",
      twoBed: "AED 2,600,000+",
      villa: "Not applicable — apartment community",
    },
    rentalYields: { apartments: "5-6%", villas: "Not applicable" },
    propertyTypes: ["Apartments", "Penthouses", "Branded Residences"],
    lifestyle:
      "Dubai's most prestigious address, walking distance to Dubai Mall, the Dubai Opera district and the Burj Khalifa fountain promenade.",
    transport: "Direct Dubai Metro access via Burj Khalifa/Dubai Mall station, plus extensive valet and taxi infrastructure.",
    futureGrowth:
      "Limited new land supply keeps Downtown largely built out; growth is concentrated in select new towers and branded residence launches rather than broad new development.",
    risks:
      "Among the highest entry price points in Dubai, with rental yields typically lower than newer or less central communities — the trade-off is address prestige and long-term liquidity.",
    investmentView:
      "Best viewed as a capital-preservation and prestige play rather than a high-yield rental strategy; consistently one of the most liquid resale markets in Dubai.",
  },
  {
    slug: "dubai-hills-estate",
    name: "Dubai Hills Estate",
    heroImage: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1600",
    overview:
      "A large master-planned community by Emaar built around an 18-hole golf course, with a mix of villas, townhouses and mid-rise apartments plus its own mall and schools.",
    bestFor:
      "Families relocating to Dubai wanting schools and green space nearby, and investors seeking a growth community still expanding in phases.",
    avgPriceRange: {
      studio: "AED 750,000+ (apartments)",
      oneBed: "AED 1,100,000+",
      twoBed: "AED 1,900,000+",
      villa: "AED 4,500,000+",
    },
    rentalYields: { apartments: "6-6.5%", villas: "4.5-5%" },
    propertyTypes: ["Apartments", "Townhouses", "Villas"],
    lifestyle:
      "Golf course views, Dubai Hills Mall on-site, several international schools within the community, and extensive park and cycling infrastructure.",
    transport:
      "No direct metro station within the community currently; residents typically rely on cars, with planned future connectivity as the area matures.",
    futureGrowth:
      "Still an actively developing master plan with new phases regularly released, which supports medium-term appreciation potential as infrastructure and amenities mature.",
    risks:
      "Some newer clusters remain under construction alongside completed areas, meaning ongoing building activity nearby for the next several years; lack of direct metro access is a consideration for tenants who prioritise it.",
    investmentView:
      "One of the stronger family-oriented growth communities in Dubai currently, particularly for villas and townhouses aimed at end-user families and long-term holders.",
  },
];

export function getAreaGuideBySlug(slug: string) {
  return areaGuides.find((a) => a.slug === slug);
}
