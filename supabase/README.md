# Supabase

Database schema and migrations for Cadence.

## Applying migrations

**Option A — Supabase Studio (quickest):** open your project's SQL editor, paste
the contents of `migrations/0001_init.sql`, and run it.

**Option B — Supabase CLI (recommended for ongoing work):**

```bash
# One-time: link the local project to your Supabase project
npx supabase link --project-ref <your-project-ref>

# Apply all migrations
npx supabase db push
```

## Conventions

- Migrations are append-only and numbered (`0001_`, `0002_`, …). Never edit a
  migration that has already been applied to a shared environment — add a new one.
- **Every table must enable Row Level Security** with owner-scoped policies. The
  anon key is public, so RLS is what actually protects user data.
- After changing the schema, regenerate the TypeScript types so the app stays in
  sync:

  ```bash
  npx supabase gen types typescript --project-id <ref> > ../src/types/database.types.ts
  ```
