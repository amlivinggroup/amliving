import { defineField, defineType } from "sanity";

export default defineType({
  name: "areaGuide",
  title: "Area Guide",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name" } }),
    defineField({ name: "heroImage", type: "image" }),
    defineField({ name: "overview", type: "text" }),
    defineField({ name: "bestFor", type: "text" }),
    defineField({
      name: "avgPriceRange",
      type: "object",
      fields: [
        { name: "studio", type: "string" },
        { name: "oneBed", type: "string" },
        { name: "twoBed", type: "string" },
        { name: "villa", type: "string" },
      ],
    }),
    defineField({
      name: "rentalYields",
      type: "object",
      fields: [
        { name: "apartments", type: "string" },
        { name: "villas", type: "string" },
      ],
    }),
    defineField({ name: "propertyTypes", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "lifestyle", type: "text" }),
    defineField({ name: "transport", type: "text" }),
    defineField({ name: "futureGrowth", type: "text" }),
    defineField({ name: "risks", type: "text" }),
    defineField({ name: "investmentView", type: "text" }),
  ],
});
