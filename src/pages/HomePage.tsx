import { GameGrid } from "../components/GameGrid";
import { games } from "../data/games";
import { formatTokens } from "../lib/format";

export function HomePage() {
  const makers = new Set(games.map((game) => game.creator)).size;
  const tokens = games.reduce((sum, game) => sum + (game.tokensUsed ?? 0), 0);

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6 sm:pt-16">
        <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent-text)]">
          The Sauce Games hub
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
          Games &amp; experiments, cooked up in the open.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)]">
          Free to play, right in your browser. Every game comes with who made it, how long it
          took, how many tokens it ate, and a little ramble about how it all went.
        </p>

        <dl className="mt-8 flex flex-wrap gap-3">
          <Stat label="games" value={String(games.length)} />
          <Stat label="makers" value={String(makers)} />
          {tokens > 0 && <Stat label="tokens logged" value={formatTokens(tokens)} />}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6" aria-label="All games">
        <GameGrid games={games} />
      </section>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-2 rounded-xl border-2 border-[var(--color-charcoal)] bg-[var(--color-surface)] px-4 py-2 sauce-shadow dark:border-black">
      <dt className="sr-only">{label}</dt>
      <dd className="font-display text-xl font-bold">{value}</dd>
      <span className="text-sm text-[var(--color-muted)]" aria-hidden="true">
        {label}
      </span>
    </div>
  );
}
