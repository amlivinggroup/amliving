import { defineField, defineType } from "sanity";

export default defineType({
  name: "marketReport",
  title: "Market Report",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "summary", type: "text" }),
    defineField({ name: "body", type: "array", of: [{ type: "block" }] }),
    defineField({ name: "category", type: "string", options: { list: ["area", "developer", "yield", "transaction", "outlook"] } }),
    defineField({ name: "pdf", type: "file" }),
    defineField({ name: "publishedAt", type: "datetime" }),
  ],
});
