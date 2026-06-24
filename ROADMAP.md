# Roadmap

The point of this file is a steady supply of **small, shippable features** — each
one roughly a day's work, with a clear acceptance criterion and a test. Pick one,
open an issue from it, ship it, repeat.

## Now (foundation — done)

- [x] Project scaffold: Next.js 16, TypeScript, Tailwind v4
- [x] Validated environment variables (Zod)
- [x] Supabase clients (browser / server / proxy session refresh)
- [x] Database schema with Row Level Security
- [x] Pure streak engine + unit tests
- [x] CI (lint, typecheck, test, build), CodeQL, Dependabot
- [x] Security headers, health check, docs

## Next (the first features to build)

These turn the foundation into a usable app. Roughly in order:

1. **Auth: sign up / sign in** with Supabase email + password (server actions).
2. **Auth: protected routes** — redirect unauthenticated users from `/app`.
3. **Habit: create** — form + server action + Zod validation.
4. **Habit: list** — show the signed-in user's habits.
5. **Habit: mark complete today** — insert a `habit_entries` row (idempotent).
6. **Streak display** — wire `calculateStreaks` into the habit card.
7. **Habit: edit & archive.**
8. **Dashboard** — today's habits at a glance.

## Daily feature backlog

Grab anything below. Keep each PR small and tested.

### Habits & streaks

- [ ] Habit color picker
- [ ] Weekly-cadence habits (not just daily)
- [ ] Calendar heatmap of completions (the "green squares")
- [ ] "Longest streak" badge and personal bests
- [ ] Streak freeze / grace day
- [ ] Reorder habits (drag and drop)
- [ ] Notes on a completion
- [ ] Bulk "mark all done"

### Stats & insights

- [ ] Completion rate over the last 30 days
- [ ] Per-habit trend sparkline
- [ ] Weekly summary view
- [ ] Export data as CSV / JSON

### Account & settings

- [ ] Profile page (display name, username)
- [ ] Avatar upload (Supabase Storage)
- [ ] Theme toggle (light / dark / system)
- [ ] Time zone preference (affects what "today" means)
- [ ] Delete account (GDPR-friendly cascade)

### Notifications

- [ ] Daily reminder email (Supabase scheduled function)
- [ ] Web push for "don't break your streak"
- [ ] Configurable reminder time

### Platform & DX

- [ ] Pre-commit hooks (husky + lint-staged)
- [ ] Playwright end-to-end tests
- [ ] Storybook for components
- [ ] Strict Content-Security-Policy with per-request nonces
- [ ] Rate limiting on auth endpoints
- [ ] `robots.ts` + `sitemap.ts`
- [ ] PWA / installable app
- [ ] Error monitoring (Sentry)
- [ ] Seed script for local development

## Later (bigger bets)

- Shared habits / accountability partners
- Public profile pages with opt-in streak sharing
- Mobile app (Expo) sharing the Supabase backend
- AI-suggested habits and check-in summaries
