import type { GameEntry } from "../data/games";
import { GameCard } from "./GameCard";
import { usePlayCounts } from "../lib/analytics";

export function GameGrid({ games }: { games: GameEntry[] }) {
  const plays = usePlayCounts();
  if (games.length === 0) {
    return (
      <p className="py-20 text-center text-sm text-[var(--color-muted)]">
        Nothing cooking yet. Add the first game to{" "}
        <code className="rounded bg-[var(--color-surface-2)] px-1.5 py-0.5 text-xs">
          src/data/games.ts
        </code>
        .
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {games.map((game) => (
        <GameCard key={game.id} game={game} plays={plays?.[game.id]} />
      ))}
    </div>
  );
}
