# AM Living Group — Sanity Studio

This is a **standalone** Sanity Studio project, intentionally separate from
the Next.js app so the main site doesn't need `sanity` as a dependency.

## Setup

```bash
cd sanity
npm install
npx sanity login
npx sanity init --project-id <your-project-id> --dataset production
npm run dev      # local Studio at http://localhost:3333
npm run deploy   # hosted Studio at https://<project>.sanity.studio
```

Then set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` in
the main app's `.env.local` and wire up `@sanity/client` in the Next.js app
to query this dataset (replacing the static files in `/data` once ready).
