import { z } from "zod";

/**
 * Centralised, validated access to environment variables.
 *
 * Import `env` from here instead of reading `process.env` directly. Validation
 * runs once at module load, so a misconfigured deployment fails fast with a
 * clear message rather than surfacing as a confusing `undefined` at runtime.
 */

const urlString = z.string().refine((value) => {
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}, "must be a valid URL");

const clientSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: urlString,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1, "is required"),
  NEXT_PUBLIC_SITE_URL: urlString.default("http://localhost:3000"),
});

const serverSchema = z.object({
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
});

function formatIssues(error: z.ZodError): string {
  return error.issues.map((issue) => `  • ${issue.path.join(".")}: ${issue.message}`).join("\n");
}

// Reference each NEXT_PUBLIC_* var explicitly so Next.js can inline the values
// into client bundles (it only replaces literal `process.env.NEXT_PUBLIC_X`).
const parsedClient = clientSchema.safeParse({
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});

if (!parsedClient.success) {
  throw new Error(
    `❌ Invalid public environment variables:\n${formatIssues(parsedClient.error)}\n\n` +
      `Did you copy .env.example to .env.local and fill it in?`,
  );
}

const isServer = typeof window === "undefined";
const parsedServer = serverSchema.safeParse(isServer ? process.env : {});

if (isServer && !parsedServer.success) {
  throw new Error(`❌ Invalid server environment variables:\n${formatIssues(parsedServer.error)}`);
}

export const env = {
  ...parsedClient.data,
  ...(parsedServer.success ? parsedServer.data : { NODE_ENV: "development" as const }),
};
