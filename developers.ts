import { Developer } from "@/types";

export const developers: Developer[] = [
  {
    slug: "emaar",
    name: "Emaar Properties",
    logoInitial: "E",
    heroImage: "https://images.unsplash.com/photo-1583096237621-46e0da4be5a1?w=1600",
    overview:
      "Emaar is Dubai's largest and most established master developer, responsible for Downtown Dubai, Dubai Marina, Dubai Hills Estate and Emaar Beachfront. A default reference point for delivery reliability in the Dubai market.",
    trackRecord:
      "Decades of completed large-scale communities with a strong record of handing over projects on or close to schedule. Emaar-built communities tend to hold rental demand and resale liquidity better than most, given brand recognition among both residents and tenants.",
    strengths: [
      "Strong delivery track record across large master communities",
      "High resale liquidity — Emaar properties tend to sell faster",
      "Well-managed common areas and facilities post-handover",
      "Broadest range of price points from studios to villas",
    ],
    risks: [
      "Premium pricing versus comparable non-Emaar communities",
      "Larger master-plan phases mean longer construction timelines on new launches",
      "Service charges on some towers run higher than the market average",
    ],
    amView:
      "Our view: Emaar is the lowest-risk developer choice in Dubai for buyers who prioritise resale liquidity and long-term community management over maximising yield. Worth the premium for end-users and conservative investors; less compelling for pure yield-chasing.",
  },
  {
    slug: "sobha",
    name: "Sobha Realty",
    logoInitial: "S",
    heroImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1600",
    overview:
      "Sobha is known for in-house construction and finishing quality, with Sobha Hartland in MBR City as its flagship Dubai community — positioned firmly at the upper end of build quality.",
    trackRecord:
      "Sobha's in-house contracting model (rather than outsourcing construction) is central to its reputation for finish quality. Delivery timelines have generally tracked close to plan across Hartland phases.",
    strengths: [
      "In-house construction — tighter quality control than most developers",
      "Strong finishing specification, noticeable in fittings and joinery",
      "Established master community in Sobha Hartland with lagoon and green infrastructure",
    ],
    risks: [
      "Smaller total portfolio than Emaar or Damac — less community-level diversification",
      "Premium build quality is priced in, affecting entry yield",
    ],
    amView:
      "Our view: Sobha suits buyers prioritising build and finish quality over maximum yield — particularly end-users and long-hold investors in villas and townhouses rather than high-turnover rental plays.",
  },
  {
    slug: "damac",
    name: "Damac Properties",
    logoInitial: "D",
    heroImage: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1600",
    overview:
      "Damac is one of Dubai's largest private developers by volume, known for aggressive payment plans and high-density communities such as Damac Lagoons and Damac Hills.",
    trackRecord:
      "Damac has delivered a large volume of units across Dubai, with construction timelines that have historically run longer than initial marketing estimates on some projects — worth checking against the specific phase you're considering rather than the brand as a whole.",
    strengths: [
      "Flexible, buyer-friendly payment plans, often the most accessible entry point off-plan",
      "High volume of stock across a wide range of price points",
      "Distinctive community theming (Lagoons, Hills) that stands out in marketing and resale",
    ],
    risks: [
      "Construction timelines have varied by phase — track record should be checked project by project",
      "Higher unit density in some communities than Emaar or Sobha equivalents",
      "Resale liquidity varies significantly by specific cluster",
    ],
    amView:
      "Our view: Damac can work well for investors prioritising a low entry point and flexible payment plan, provided expectations on handover timing are realistic and the specific project's delivery history is checked before committing — which is exactly what we do before recommending one.",
  },
];

export function getDeveloperBySlug(slug: string) {
  return developers.find((d) => d.slug === slug);
}
