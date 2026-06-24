# Contributing

Thanks for helping build Cadence! The goal is a steady stream of small,
high-quality changes.

## Workflow

1. Pick an item from [ROADMAP.md](./ROADMAP.md) (or open an issue).
2. Create a branch: `feat/<short-name>` or `fix/<short-name>`.
3. Make the change. Keep PRs small and focused — one feature or fix each.
4. Make sure the checks pass locally:

   ```bash
   npm run lint
   npm run typecheck
   npm run test
   ```

5. Open a pull request and fill in the template. CI must be green to merge.

## Conventions

- **Commits:** [Conventional Commits](https://www.conventionalcommits.org) —
  `feat:`, `fix:`, `chore:`, `docs:`, `test:`, `refactor:`.
- **Tests:** business logic (anything in `src/lib`) should have unit tests.
  Co-locate tests as `*.test.ts(x)` next to the code.
- **Database:** schema changes go in a new, numbered migration under
  `supabase/migrations/`. Always keep Row Level Security policies in place.
- **Secrets:** never commit `.env.local` or any real key. `process.env` is read
  only through `src/env.ts`.

## Definition of done

- The feature works and is covered by a test.
- `lint`, `typecheck`, and `test` pass.
- Docs/ROADMAP updated if behavior changed.
