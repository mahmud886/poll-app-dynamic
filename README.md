# Episode Poll App

Next.js 16 + Supabase app for creating episodes, attaching polls, and collecting votes with real-time results.

## Features

- Create and browse episodes (season + episode metadata, release dates)
- Create polls per episode with rich option descriptions
- Public voting backed by Supabase RPC for atomic vote increments
- Global polls view with live percentages and totals
- Analytics page with platform stats and top polls
- Modern animated UI with Tailwind CSS and dark-first design

## Stack

- Next.js 16 / React 19 / TypeScript
- Tailwind CSS 4
- Supabase (Postgres, row-level policies, RPC `increment_vote`)

## Prerequisites

- Node.js 18+ (recommend 20+)
- Supabase project (URL + anon key)

## Setup

1) Install dependencies
```bash
npm install
```

2) Configure environment
Create `.env.local` with your Supabase details:
```
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_ANON_KEY
```

3) Provision the database
Run `supabase-setup.sql` in the Supabase SQL Editor (`/supabase-setup.sql`). This creates tables, indexes, RLS policies, sample RPC `increment_vote`, and optional seed data (uncomment in the file if you want it).

4) Start the app
```bash
npm run dev
```
Visit the URL shown in the terminal (defaults to http://localhost:3000).

## Scripts

- `npm run dev` — start Next.js dev server
- `npm run build` / `npm start` — production build/serve
- `npm run lint` — lint with ESLint
- `npm run json-server` — legacy mock API (not used when Supabase is configured)
- `npm run migrate` — run `migrate-data.ts` via tsx
- `npm run test:supabase` — simple Supabase connectivity test via tsx

## App Map (key routes)

- `/` — landing with navigation to core areas
- `/episodes` — list episodes by season; create via `/episodes/create`
- `/episodes/[id]/polls` — polls for an episode; create via `/episodes/[id]/polls/create`
- `/polls` — all polls with voting and percentages; create via `/polls/create`
- `/polls/[id]` — poll detail view
- `/stats` — platform analytics and top polls

## Project Structure

```
app/
  layout.tsx
  globals.css
  page.tsx
  loading.tsx
  episodes/
    page.tsx
    loading.tsx
    create/page.tsx
    [id]/polls/
      page.tsx
      loading.tsx
      create/page.tsx
  polls/
    page.tsx          # all polls list + voting
    loading.tsx
    create/page.tsx   # standalone poll creator
    [id]/page.tsx     # poll detail
  stats/page.tsx
components/
  ...                # shared UI (e.g., Skeletons.tsx)
lib/
  api.ts             # Supabase data layer + vote RPC
  supabase.ts        # Supabase client
public/
  ...                # static assets
supabase-setup.sql   # database schema + policies + increment_vote RPC
package.json
```

## Supabase notes

- The SQL script enables public read/insert for simplicity and allows updating `poll_options` so votes can increment without auth.
- Votes are incremented through the `increment_vote` Postgres function called via `supabase.rpc`.
- If you need stricter security, tighten the RLS policies and use authenticated Supabase clients.
