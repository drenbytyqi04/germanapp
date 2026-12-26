# Germanwithpoema

A German-language school platform for Albanian speakers. Next.js, Tailwind CSS and Supabase, hosted on Vercel.

## Run it

Needs Node 22 or 24. The current pages need no environment variables or database.

```bash
npm install
npm run dev
```

## Checks

CI runs all of these on every pull request.

| Command | What it does |
|---|---|
| `npm run typecheck` | TypeScript |
| `npm run lint` | ESLint |
| `npm test` | Unit tests |
| `npm run build` | Production build |
| `npm run e2e` | Phone-sized browser tests against the last build |

The first `e2e` run on a new computer needs `npx playwright install chromium`.

## Database

Needs Docker. Change the schema only by adding a file to `supabase/migrations`.

```bash
npx supabase@3.8.0 start
npx supabase@3.8.0 migration new <name>
npx supabase@3.8.0 db reset
```

`start` prints the local URL and keys. Copy `.env.example` to `.env.local` and put them there. `db reset` wipes the local database and reapplies every migration.

## Deployment

Vercel builds a preview for every pull request and deploys `main` to production. Functions run in Frankfurt (`vercel.json`). Previews use the development database and production uses its own; never mix them.

To set it up, import this repository at [vercel.com/new](https://vercel.com/new) and keep the detected Next.js settings. No environment variables are needed until Phase 1; after that, set the ones in `.env.example` separately for Preview and Production.

## Pinned versions

- **TypeScript 6**: `eslint-config-next` does not support 7 yet.
- **ESLint 9**: the React, import and accessibility plugins do not support 10 yet. ESLint 9 no longer gets updates, so move up as soon as they do.
