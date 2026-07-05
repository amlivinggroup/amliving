import { defineField, defineType } from "sanity";

/**
 * Editable copy for the 9 core service pages, mirroring the shape
 * consumed by ServicePageTemplate in the Next.js app. Lets marketing
 * edit hero copy, journey steps, packages and FAQs without a deploy.
 */
export default defineType({
  name: "servicePage",
  title: "Service Page",
  type: "document",
  fields: [
    defineField({ name: "slug", type: "slug", validation: (r) => r.required() }),
    defineField({ name: "division", type: "string" }),
    defineField({ name: "seoTitle", type: "string" }),
    defineField({ name: "metaDescription", type: "text" }),
    defineField({ name: "eyebrow", type: "string" }),
    defineField({ name: "h1", type: "string" }),
    defineField({ name: "heroSubcopy", type: "text" }),
    defineField({ name: "primaryCta", type: "string" }),
    defineField({
      name: "whoItsFor",
      type: "array",
      of: [{ type: "object", fields: [{ name: "title", type: "string" }, { name: "description", type: "text" }] }],
    }),
    defineField({
      name: "whatsIncluded",
      type: "array",
      of: [{ type: "object", fields: [{ name: "title", type: "string" }, { name: "description", type: "text" }] }],
    }),
    defineField({
      name: "howItWorks",
      type: "array",
      of: [{ type: "object", fields: [{ name: "step", type: "string" }, { name: "title", type: "string" }, { name: "description", type: "text" }] }],
    }),
    defineField({
      name: "packages",
      type: "array",
      of: [{ type: "object", fields: [{ name: "name", type: "string" }, { name: "description", type: "text" }, { name: "features", type: "array", of: [{ type: "string" }] }] }],
    }),
    defineField({
      name: "faqs",
      type: "array",
      of: [{ type: "object", fields: [{ name: "question", type: "string" }, { name: "answer", type: "text" }] }],
    }),
    defineField({ name: "closingHeadline", type: "string" }),
    defineField({ name: "closingSubcopy", type: "text" }),
  ],
});
