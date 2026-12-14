import { GameGrid } from "../components/GameGrid";
import { games } from "../data/games";

export function HomePage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6 sm:pt-16">
        <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          Sauce Games
        </h1>
        <p className="mt-3 text-lg text-[var(--color-muted)]">
          Experiments using fully agentic workflows.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6" aria-label="All games">
        <GameGrid games={games} />
      </section>
    </>
  );
}
