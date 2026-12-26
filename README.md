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

## Content

- `content/bank/`: test questions, explanations, help for Albanian speakers and plan exercises, one file per level.
- `BANK_APPROVED` in `content/bank/index.ts` keeps the level test closed on the live site until the teacher has checked everything. Previews and local runs always show the drafts.
- `npm run review -- <file.pdf>` writes the whole bank as a PDF for the teacher to check.
- Listening questions stay out of the test until their `audio` field points to a recording in `public/`. The teacher records the `script`.
- `content/school.ts`: prices, contact details, teacher and course dates. `null` shows a TODO locally and in previews and hides the block on the live site.

Until the database is connected, a level test lives in a cookie in the visitor's browser and nothing is stored on the server.

## Oral exam

`/provimi` runs the B1 demo with sample answers from `lib/exam/sample.ts` and is a 404 on the live site. `lib/ai/types.ts` holds the interfaces the real providers will implement. Before it opens (`examIsOpen` in `lib/stage.ts`): choose the providers, connect the database for limits and cost tracking, name the providers on the privacy page and have the teacher approve `content/exam/b1.ts`.

## Database

Not in use yet.

Needs Docker. Change the schema only by adding a file to `supabase/migrations`.

```bash
npx supabase@3.8.0 start
npx supabase@3.8.0 migration new <name>
npx supabase@3.8.0 db reset
```

`start` prints the local URL and keys. Copy `.env.example` to `.env.local` and put them there. `db reset` wipes the local database and reapplies every migration.

## Deployment

Vercel builds a preview for every pull request and deploys `main` to production. Functions run in Frankfurt (`vercel.json`). Previews use the development database and production uses its own; never mix them.

To set it up, import this repository at [vercel.com/new](https://vercel.com/new) and keep the detected Next.js settings. No environment variables are needed until the database is connected; after that, set the ones in `.env.example` separately for Preview and Production.

## Pinned versions

- **TypeScript 6**: `eslint-config-next` does not support 7 yet.
- **ESLint 9**: the React, import and accessibility plugins do not support 10 yet. ESLint 9 no longer gets updates, so move up as soon as they do.
