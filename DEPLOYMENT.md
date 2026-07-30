# Deployment — Krakowska Gastronomia

## Build Command
```bash
npm run build
```

## Runtime
The CMS panel requires server-side rendering. Use a Node server/VPS deployment:

```bash
npm install
npm run build
HOST=0.0.0.0 PORT=4321 npm start
```

The admin panel is available at `/admin/login`.

## Environment Variables
Set these variables on the server:

```
SUPABASE_URL=https://iuplllqkfwjvkagahuom.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
SUPABASE_STORAGE_BUCKET=cms-uploads
```

Local JSON files are used only as a development fallback when Supabase variables are missing.

## Supabase Setup
1. Open Supabase SQL Editor.
2. Run `supabase/schema.sql`.
3. Add the service role key to `.env` locally, then seed initial data:

```bash
npm run supabase:seed
```

For future integrations (analytics, CMS), add to `.env`:
```
# Optional: analytics
PUBLIC_PLAUSIBLE_DOMAIN=krakowskagastronomia.pl
```

## Deploying to Netlify

Static Netlify hosting will not run the CMS panel because `/admin` and `/api/cms/*` require a server runtime.

### Netlify Forms
The contact form on `/wspolpraca` uses Netlify Forms. After deploying:
1. Go to your Netlify dashboard → Forms tab
2. The `wspolpraca` form will appear automatically after first build
3. Set up email notifications in Forms → Settings

## Deploying to Vercel

The CMS now stores data in Supabase, so it can run on a server without relying on persistent local JSON files. Keep `SUPABASE_SERVICE_ROLE_KEY` server-side only.

## Local Development
```bash
npm install
npm run dev
# Visit http://localhost:4321
```

## Tech Stack
- Astro 7 (SSR output)
- React 18 (islands architecture)
- Tailwind CSS v4
- Framer Motion
- Leaflet.js (map)

## Pages Generated (34 total)
- `/` — Homepage with horizontal scroll
- `/nowe-lokale` — New venues listing
- `/rankingi` — Rankings index
- `/rankingi/[slug]` — 8 ranking detail pages
- `/premium` — Premium venues
- `/weekend` — Weekend guide
- `/o-nas` — About
- `/wspolpraca` — Partnership / contact
- `/artykuly` — Articles index
- `/artykuly/[slug]` — 6 article detail pages
- `/lokale/[slug]` — 12 venue detail pages
