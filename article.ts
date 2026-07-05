import { defineField, defineType } from "sanity";

export default defineType({
  name: "article",
  title: "Article / Insight",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "excerpt", type: "text" }),
    defineField({ name: "body", type: "array", of: [{ type: "block" }] }),
    defineField({ name: "category", type: "string" }),
    defineField({ name: "heroImage", type: "image" }),
    defineField({ name: "authorName", type: "string" }),
    defineField({ name: "publishedAt", type: "datetime" }),
  ],
});
