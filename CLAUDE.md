# Working rules

The owner holds the full build plan. Build one phase at a time, then stop, show what works and wait for approval.

- Text shown to users is Albanian and lives in `messages/sq.ts`. Code, comments and commits are in English.
- Never invent school facts: prices, dates, contact details, teacher biography, testimonials, pass rates. If one is missing, show a `TODO` in development and hide the block in production.
- Do not copy text, questions or images from other schools or official exam papers.
- Check current official documentation before using a library, model name or API. Next.js ships its own in `node_modules/next/dist/docs`.
- Mobile first: every screen works at 360 px. Touch targets at least 44 px, visible focus, labels on every field, WCAG AA contrast.
- Use only the colour tokens in `app/globals.css`. Text on gold is always ink. Never show correct or wrong by colour alone.
- Secrets never go in the repository, in logs or in a `NEXT_PUBLIC_` variable. Read them through `lib/env/server.ts`.
- Validate every input and every AI response with Zod, on the server.
- Every table has row level security. Anonymous visitors never touch tables directly; everything goes through the server.
- Change the schema only through `supabase/migrations`.
- Ask before adding a paid service, deleting data or running a destructive migration.
- One feature per branch and pull request, with small commits.
