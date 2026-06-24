import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { StreakBadge } from "./streak-badge";

describe("StreakBadge", () => {
  it("shows a flame and a singular label for a one-day streak", () => {
    render(<StreakBadge current={1} />);
    expect(screen.getByRole("status")).toHaveTextContent("1 day");
    expect(screen.getByText("🔥")).toBeInTheDocument();
  });

  it("pluralises multi-day streaks", () => {
    render(<StreakBadge current={5} />);
    expect(screen.getByRole("status")).toHaveAccessibleName("Current streak: 5 days");
  });

  it("shows a resting state at zero", () => {
    render(<StreakBadge current={0} />);
    expect(screen.getByText("💤")).toBeInTheDocument();
  });
});
