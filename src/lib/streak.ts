/**
 * Pure streak math for habit tracking. No I/O, no framework — just dates in,
 * numbers out, which makes it trivial to unit test and reuse on client/server.
 */

/** A calendar date with no time component, formatted as `YYYY-MM-DD` (UTC). */
export type ISODate = string;

const MS_PER_DAY = 86_400_000;

/** Format a `Date` as an `ISODate` using its UTC calendar day. */
export function toISODate(date: Date): ISODate {
  return date.toISOString().slice(0, 10);
}

/** Shift an `ISODate` by a whole number of days (negative shifts backwards). */
export function addDays(date: ISODate, days: number): ISODate {
  const [year, month, day] = date.split("-").map(Number);
  const utc = Date.UTC(year, month - 1, day);
  return toISODate(new Date(utc + days * MS_PER_DAY));
}

export interface StreakResult {
  /** Length of the run ending today (or yesterday, so an unfinished today is forgiven). */
  current: number;
  /** Longest consecutive run ever recorded. */
  longest: number;
}

/**
 * Calculate the current and longest streaks from the dates a habit was completed.
 *
 * The current streak counts back from `today`. If today has not been completed
 * yet, the streak is measured from yesterday, so it is not prematurely broken
 * partway through the day.
 */
export function calculateStreaks(completedDates: ISODate[], today: ISODate): StreakResult {
  const days = new Set(completedDates);

  let longest = 0;
  for (const day of days) {
    // Only start counting from the first day of a run to avoid recounting.
    if (days.has(addDays(day, -1))) continue;
    let length = 1;
    let cursor = day;
    while (days.has(addDays(cursor, 1))) {
      cursor = addDays(cursor, 1);
      length += 1;
    }
    longest = Math.max(longest, length);
  }

  let current = 0;
  let cursor = days.has(today) ? today : addDays(today, -1);
  while (days.has(cursor)) {
    current += 1;
    cursor = addDays(cursor, -1);
  }

  return { current, longest };
}
