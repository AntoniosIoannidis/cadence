import { cn } from "@/lib/utils";

export interface StreakBadgeProps {
  /** Length of the current streak in days. */
  current: number;
  className?: string;
}

/**
 * A small pill that shows the current streak. Burns bright while the streak is
 * alive and rests at zero. Purely presentational, so it is easy to unit test.
 */
export function StreakBadge({ current, className }: StreakBadgeProps) {
  const active = current > 0;
  const unit = current === 1 ? "day" : "days";

  return (
    <span
      role="status"
      aria-label={`Current streak: ${current} ${unit}`}
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium",
        active ? "bg-emerald-100 text-emerald-800" : "bg-zinc-100 text-zinc-500",
        className,
      )}
    >
      <span aria-hidden>{active ? "🔥" : "💤"}</span>
      {current} {unit}
    </span>
  );
}
