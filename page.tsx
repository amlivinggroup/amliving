import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export const metadata: Metadata = {
  title: "About AM Living Group",
  description:
    "AM Living Group is the customer-facing property platform of AM Holdings Ltd, built to manage the full Dubai property lifecycle under one roof.",
  alternates: { canonical: "/about" },
};

const DIVISIONS = [
  { name: "AM Estates", role: "Brokerage — buy, sell, lease, off-plan and investment sales" },
  { name: "AM Residences", role: "Landlord services — leasing, rent collection, tenant management" },
  { name: "AM Concierge", role: "Home management — maintenance, AC, cleaning, DEWA, emergencies" },
  { name: "AM Interiors", role: "Fit-out, renovation and furnishing" },
  { name: "AM Holiday Homes", role: "Short-term rental setup and management" },
  { name: "AM Global Desk", role: "International investor support — UK, India, UAE, Saudi, Europe" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-content px-6 py-12 lg:px-10">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      <h1 className="mt-4 font-serif text-3xl text-charcoal sm:text-4xl">About AM Living Group</h1>

      <div className="mt-8 max-w-3xl space-y-5 text-base leading-relaxed text-charcoal/80">
        <p>
          AM Living Group is a one-roof property platform for Dubai buyers, investors, landlords
          and residents. We help clients buy, sell, lease, manage, furnish, renovate, maintain and
          grow their property portfolio — through one relationship rather than a different vendor
          at every stage.
        </p>
        <p>
          The name carries the founder&apos;s own initials — Ankit Modani — alongside those of his
          daughters, Anaya and Miraya. It is a deliberate signal: this business is built around
          long-term family wealth creation, not a single transaction cycle.
        </p>
        <p>
          AM Living Group is the customer-facing brand of <strong>AM Holdings Ltd</strong>, the
          parent entity that owns and operates the group&apos;s property, real estate services,
          interiors, home management and investment-led divisions.
        </p>
      </div>

      <div className="mt-14">
        <h2 className="font-serif text-2xl text-charcoal">Group Structure</h2>
        <div className="mt-6 rounded-md border border-line-grey bg-stone-beige p-8">
          <p className="text-center font-serif text-lg text-charcoal">AM Holdings Ltd</p>
          <p className="text-center text-sm text-charcoal/60">Parent entity</p>
          <div className="my-6 mx-auto h-8 w-px bg-line-grey" />
          <p className="text-center font-serif text-xl text-bronze">AM Living Group</p>
          <p className="text-center text-sm text-charcoal/60">Customer-facing property platform</p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DIVISIONS.map((d) => (
              <div key={d.name} className="rounded-sm border border-line-grey bg-warm-white p-5">
                <p className="font-medium text-charcoal">{d.name}</p>
                <p className="mt-1 text-sm text-charcoal/60">{d.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-14 max-w-3xl">
        <h2 className="font-serif text-2xl text-charcoal">Built by operators, not just brokers</h2>
        <p className="mt-4 text-base leading-relaxed text-charcoal/80">
          The team behind AM Living Group brings experience across international business,
          building materials, natural stone and property transactions across the UAE, UK and
          India. That operational background — sourcing, manufacturing, logistics, cross-border
          deals — shapes how the platform is run: fewer promises, more follow-through, and a
          structure built to stay involved long after a transaction closes.
        </p>
      </div>
    </div>
  );
}
