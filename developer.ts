import { defineField, defineType } from "sanity";

export default defineType({
  name: "developer",
  title: "Developer",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name" } }),
    defineField({ name: "logo", type: "image" }),
    defineField({ name: "heroImage", type: "image" }),
    defineField({ name: "overview", type: "text" }),
    defineField({ name: "trackRecord", type: "text" }),
    defineField({ name: "strengths", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "risks", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "amView", type: "text" }),
  ],
});
