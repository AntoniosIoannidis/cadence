# Cadence

> A privacy-first habit & streak tracker. Build momentum one day at a time.

Cadence is a full-stack web app built to be **scalable and secure from commit
one**, and to grow with a steady stream of small, shippable features. (Yes — it's
a streak tracker that helps keep your own contribution graph green.)

<!-- Badges: replace `your-username` once the repo is on GitHub. -->

[![CI](https://github.com/your-username/cadence/actions/workflows/ci.yml/badge.svg)](https://github.com/your-username/cadence/actions/workflows/ci.yml)
[![CodeQL](https://github.com/your-username/cadence/actions/workflows/codeql.yml/badge.svg)](https://github.com/your-username/cadence/actions/workflows/codeql.yml)

## Stack

| Layer      | Choice                                                   |
| ---------- | -------------------------------------------------------- |
| Framework  | [Next.js 16](https://nextjs.org) (App Router) + React 19 |
| Language   | TypeScript (strict)                                      |
| Styling    | Tailwind CSS v4                                          |
| Backend    | [Supabase](https://supabase.com) (Postgres, Auth, RLS)   |
| Validation | [Zod](https://zod.dev)                                   |
| Testing    | [Vitest](https://vitest.dev) + React Testing Library     |
| CI         | GitHub Actions + CodeQL + Dependabot                     |

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env.local   # then fill in your Supabase values

# 3. Set up the database
#    Apply supabase/migrations/0001_init.sql (see supabase/README.md)

# 4. Run the dev server
npm run dev                  # http://localhost:3000
```

> Requires Node `>=20.9` (see `.nvmrc` for the recommended version).

## Scripts

| Script                  | Purpose                          |
| ----------------------- | -------------------------------- |
| `npm run dev`           | Start the dev server             |
| `npm run build`         | Production build                 |
| `npm run start`         | Serve the production build       |
| `npm run lint`          | Lint with ESLint                 |
| `npm run typecheck`     | Type-check with `tsc`            |
| `npm run test`          | Run unit tests once              |
| `npm run test:watch`    | Run unit tests in watch mode     |
| `npm run test:coverage` | Run tests with a coverage report |
| `npm run format`        | Format with Prettier             |

## Project structure

```
src/
  app/                 # App Router routes (pages, layouts, route handlers)
    health/route.ts    # JSON health check for uptime monitors
  components/          # Reusable UI components
  lib/
    streak.ts          # Pure streak math (fully unit-tested)
    utils.ts           # Small shared helpers
    supabase/          # Browser, server, and proxy Supabase clients
  types/               # Shared types (incl. generated DB types)
  env.ts               # Validated environment variables (Zod)
  proxy.ts             # Session refresh (the Next.js 16 successor to middleware)
supabase/migrations/   # Versioned SQL schema with Row Level Security
.github/               # CI, CodeQL, Dependabot, issue/PR templates
```

## Security

Security is a first-class concern — see [SECURITY.md](./SECURITY.md). Highlights:

- **Row Level Security** on every table; the public anon key can only ever touch
  the signed-in user's own rows.
- **Validated env** via Zod so misconfiguration fails fast.
- **Baseline security headers** (HSTS, `nosniff`, `X-Frame-Options`, etc.).
- **CodeQL** scanning and **Dependabot** updates run automatically.

## Roadmap

The running backlog of small, daily-sized features lives in
[ROADMAP.md](./ROADMAP.md). Contributions welcome — see
[CONTRIBUTING.md](./CONTRIBUTING.md).

## License

[MIT](./LICENSE)
