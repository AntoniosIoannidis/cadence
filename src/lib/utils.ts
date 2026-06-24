/**
 * Join class names, dropping any falsy values. Keeps JSX `className`
 * expressions readable without pulling in a dependency.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Format an ISO date (or Date) as a human-friendly label, e.g. "Jun 24, 2026". */
export function formatDate(date: string | Date, locale = "en-US"): string {
  const value = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(value);
}

/** Exhaustiveness helper: makes TypeScript fail if a union member is unhandled. */
export function assertNever(value: never): never {
  throw new Error(`Unexpected value: ${JSON.stringify(value)}`);
}
