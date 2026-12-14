import type { GameStatus } from "../data/games";

const STYLES: Record<GameStatus, string> = {
  Playable: "",
  Prototype: "bg-[var(--color-charcoal)] text-[var(--color-cream)] dark:bg-[var(--color-cream)] dark:text-[var(--color-charcoal)]",
  "Tiny Toy": "bg-amber-300 text-[var(--color-charcoal)]",
  WIP: "bg-sky-300 text-[var(--color-charcoal)]",
  Archived: "bg-[var(--color-surface-2)] text-[var(--color-muted)]",
};

export function StatusPill({ status, className = "" }: { status: GameStatus; className?: string }) {
  // Playable games are the "real" ones and don't need a badge.
  if (status === "Playable") return null;
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wide ${STYLES[status]} ${className}`}
    >
      {status}
    </span>
  );
}
