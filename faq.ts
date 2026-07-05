import { defineField, defineType } from "sanity";

export default defineType({
  name: "faq",
  title: "Global FAQ",
  type: "document",
  fields: [
    defineField({ name: "question", type: "string" }),
    defineField({ name: "answer", type: "text" }),
    defineField({ name: "relatedPage", type: "string" }),
  ],
});
