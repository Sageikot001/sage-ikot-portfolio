# Nsikak-Abasi Ikot, portfolio

React, Vite and Three.js. `npm install`, then `npm run dev`.

## Changing content

- **In code:** edit `src/content/projects.js`, or `experience.js`. Images go in `public/work`.
- **In Supabase:** edit the `projects` and `experience` tables in the dashboard. A row replaces the bundled item with the same `slug`, a new `slug` adds an item, and only rows with `published` ticked are shown.

The bundled content always loads first, so the site still works if the database is paused.

## Connecting Supabase

1. In the SQL editor, run `supabase/migrations/0001_portfolio.sql`, then `supabase/seed.sql`.
2. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel and in `.env`. Never use the service role key here.
3. Redeploy.

After editing the bundled content, `npm run seed:sql` rebuilds the seed file.

## Bringing over the old Appwrite data

1. Restore the project in the Appwrite console.
2. With the old `VITE_APPWRITE_*` values in `.env`, run `node --env-file=.env scripts/appwrite-to-supabase.mjs`.
3. Run `supabase/from-appwrite.sql` in Supabase. Rows arrive unpublished for you to review.
