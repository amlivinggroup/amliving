import { defineField, defineType } from "sanity";

export default defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "whatsappNumber", type: "string" }),
    defineField({ name: "phone", type: "string" }),
    defineField({ name: "email", type: "string" }),
    defineField({ name: "tradeLicence", type: "string" }),
    defineField({ name: "reraNumber", type: "string" }),
    defineField({ name: "ornNumber", type: "string" }),
    defineField({ name: "dldPermit", type: "string" }),
    defineField({ name: "socialLinks", type: "object", fields: [
      { name: "instagram", type: "url" },
      { name: "linkedin", type: "url" },
      { name: "youtube", type: "url" },
    ]}),
  ],
});
