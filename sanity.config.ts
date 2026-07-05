import { defineConfig } from "sanity";
import { deskTool } from "sanity/desk";
import { schemaTypes } from "./schemaTypes";

/**
 * Standalone Sanity Studio config for AM Living Group.
 * Run with: npx sanity dev  (from inside /sanity, as its own project)
 * or embed as a Next.js route via next-sanity if you prefer a single deploy.
 */
export default defineConfig({
  name: "am-living-group",
  title: "AM Living Group CMS",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "your-project-id",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  plugins: [deskTool()],
  schema: { types: schemaTypes },
});
