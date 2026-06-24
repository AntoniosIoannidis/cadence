@AGENTS.md

# Cadence — project guide for coding agents

A privacy-first habit & streak tracker. Next.js 16 (App Router) + React 19 +
TypeScript + Tailwind v4 + Supabase. The aim is a scalable, secure codebase that
grows through small, well-tested daily features.

## Golden rules

- **Next.js 16 is newer than your training data.** Before writing framework code,
  check `node_modules/next/dist/docs/`. Notably: middleware is now **`proxy.ts`**,
  and `cookies()`/`headers()` are **async**.
- **Keep `@supabase/ssr` and `@supabase/supabase-js` in lockstep.** Mismatched
  versions silently turn typed rows into `never`. Upgrade them together and
  verify `npm ls @supabase/supabase-js` shows a single deduped version.
- **Never read `process.env` directly** — import the validated `env` from
  `src/env.ts`.
- **Every new table enables Row Level Security** with owner-scoped policies, in a
  new numbered migration under `supabase/migrations/`.
- **Business logic gets unit tests.** Pure logic lives in `src/lib` and is tested
  with Vitest. Async Server Components can't be unit-tested (Vitest limitation) —
  cover those with E2E tests instead.

## Commands

```bash
npm run dev         # dev server
npm run lint        # eslint
npm run typecheck   # tsc --noEmit
npm run test        # vitest run
npm run build       # production build
```

Before committing, ensure `lint`, `typecheck`, and `test` all pass.

## Conventions

- Path alias: `@/*` → `src/*`.
- Components: `src/components`, co-located `*.test.tsx`.
- Conventional Commits (`feat:`, `fix:`, `chore:`, …).
- Supabase clients: `@/lib/supabase/client` (browser), `@/lib/supabase/server`
  (RSC/actions/route handlers). Create a fresh server client per request.
