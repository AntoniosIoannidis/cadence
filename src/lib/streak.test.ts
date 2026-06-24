import { describe, expect, it } from "vitest";

import { addDays, calculateStreaks, toISODate } from "./streak";

describe("addDays", () => {
  it("adds and subtracts across month boundaries", () => {
    expect(addDays("2026-02-28", 1)).toBe("2026-03-01");
    expect(addDays("2026-03-01", -1)).toBe("2026-02-28");
  });

  it("handles year boundaries", () => {
    expect(addDays("2025-12-31", 1)).toBe("2026-01-01");
  });
});

describe("toISODate", () => {
  it("keeps only the calendar day", () => {
    expect(toISODate(new Date("2026-06-24T18:30:00Z"))).toBe("2026-06-24");
  });
});

describe("calculateStreaks", () => {
  const today = "2026-06-24";

  it("returns zero for no entries", () => {
    expect(calculateStreaks([], today)).toEqual({ current: 0, longest: 0 });
  });

  it("counts a single completion today", () => {
    expect(calculateStreaks([today], today)).toEqual({ current: 1, longest: 1 });
  });

  it("counts a consecutive run ending today", () => {
    expect(calculateStreaks(["2026-06-22", "2026-06-23", "2026-06-24"], today)).toEqual({
      current: 3,
      longest: 3,
    });
  });

  it("forgives an unfinished today when yesterday is done", () => {
    expect(calculateStreaks(["2026-06-22", "2026-06-23"], today)).toEqual({
      current: 2,
      longest: 2,
    });
  });

  it("breaks the current streak after a gap but remembers the longest", () => {
    const dates = ["2026-06-01", "2026-06-02", "2026-06-03", "2026-06-23", "2026-06-24"];
    expect(calculateStreaks(dates, today)).toEqual({ current: 2, longest: 3 });
  });

  it("ignores duplicate dates", () => {
    expect(calculateStreaks([today, today, today], today)).toEqual({ current: 1, longest: 1 });
  });
});
