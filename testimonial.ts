import { defineField, defineType } from "sanity";

export default defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({ name: "clientName", type: "string" }),
    defineField({ name: "quote", type: "text" }),
    defineField({ name: "category", type: "string", options: { list: ["buyer", "seller", "landlord", "investor", "relocation"] } }),
    defineField({ name: "rating", type: "number" }),
    defineField({ name: "featured", type: "boolean", initialValue: false }),
  ],
});
