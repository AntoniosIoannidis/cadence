import { StreakBadge } from "@/components/streak-badge";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-full max-w-3xl flex-col items-center justify-center gap-8 px-6 py-24 text-center">
      <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium tracking-wide text-emerald-700 uppercase">
        Day one
      </span>

      <h1 className="text-5xl font-bold tracking-tight text-balance sm:text-6xl">
        Build habits that <span className="text-emerald-600">stick</span>.
      </h1>

      <p className="max-w-xl text-lg text-pretty text-zinc-600 dark:text-zinc-300">
        Cadence is a privacy-first habit &amp; streak tracker. Show up daily, watch your streak
        grow, and keep the momentum going — one green square at a time.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <StreakBadge current={12} />
        <StreakBadge current={1} />
        <StreakBadge current={0} />
      </div>

      <a
        href="https://github.com"
        className="rounded-lg bg-emerald-600 px-5 py-3 font-medium text-white transition hover:bg-emerald-700"
      >
        Get started
      </a>
    </main>
  );
}
