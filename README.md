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
- The teacher approves or comments on each text at `/admin/pyetjet`. After an edit in `content/bank` the text waits for approval again. Set `BANK_APPROVED` to true only when all of them are approved.
- `npm run review -- <file.pdf>` writes the whole bank as a PDF for the teacher to check.
- Listening questions are recorded with two free voices, Thorsten and Kerstin (CC0): `node scripts/voice-lines.mts | python3 scripts/voice.py ...`. After editing a `script`, record it again and update `audio`; a test fails until both match.
- `content/school.ts`: prices, contact details, teacher and course dates. `null` shows a TODO locally and in previews and hides the block on the live site.

A level test lives in a cookie in the visitor's browser and nothing is stored on the server.

## Oral exam

`/provimi` runs the B1 demo with sample answers from `lib/exam/sample.ts` and is a 404 on the live site. `lib/ai/types.ts` holds the interfaces the real providers will implement. Before it opens (`examIsOpen` in `lib/stage.ts`): choose the providers, name the providers on the privacy page and have the teacher approve `content/exam/b1.ts`.

Every provider call goes through `metered` in `lib/ai/usage.ts`. It sets the highest possible cost aside from `AI_DAILY_BUDGET_EUR` before the call and records the real cost after it. Without a budget or a database only the free samples run. The examiner's fixed lines are recordings in `public/provimi`, made by the same script. Delete a file and run it again after changing its line. A visitor can start `demosPerDay` exams (`content/exam/b1.ts`), and each exam has a signed ticket with a fixed number of calls. Admins see the cost at `/admin/perdorimi`.

## Database

Holds registrations (`leads`), staff accounts (`profiles`), the teacher's verdicts on the question bank (`content_reviews`) and rate limits. The migrations in `supabase/migrations` are the only way to change it, and `lib/supabase/types.ts` follows them.

- Visitors never reach a table. The server adds a registration with the secret key and cannot read any back.
- Only an active admin can read, update or delete registrations.
- Teachers and admins review the question bank. Each verdict is signed by the database and holds only for the exact text it was given for.
- `npm run test:db` proves these rules on any empty Postgres; CI runs it on every pull request.

Registration and the panel stay hidden until all four variables are set: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY` and `HASH_SALT` (any random text of at least 16 characters). On the live site registration also waits for `PRIVACY_APPROVED` in `content/school.ts`.

### Staff accounts

1. In Supabase, turn off sign-ups under Authentication, Sign In / Providers.
2. Add the person under Authentication, Users, Add user. New accounts have no rights.
3. In the SQL editor: `update public.profiles set role = 'admin' where user_id = (select id from auth.users where email = '...');`

For a teacher use `role = 'teacher'`: they see only `/admin/pyetjet`. Everyone signs in at `/admin/hyr`.

### Local database

Needs Docker.

```bash
npx supabase@3.8.0 start
npx supabase@3.8.0 migration new <name>
npx supabase@3.8.0 db reset
```

`start` prints the local URL and keys. Copy `.env.example` to `.env.local` and put them there. `db reset` wipes the local database and reapplies every migration.

## Deployment

Vercel builds a preview for every pull request and deploys `main` to production. Functions run in Frankfurt (`vercel.json`). Previews use the development database and production uses its own; never mix them.

To set it up, import this repository at [vercel.com/new](https://vercel.com/new) and keep the detected Next.js settings. The site runs without environment variables. To connect the database, set the four above separately for Preview and Production, then redeploy: the public ones are built into the pages.

## Pinned versions

- **TypeScript 6**: `eslint-config-next` does not support 7 yet.
- **ESLint 9**: the React, import and accessibility plugins do not support 10 yet. ESLint 9 no longer gets updates, so move up as soon as they do.
