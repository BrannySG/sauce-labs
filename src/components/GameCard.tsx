import { useState } from "react";
import type { GameEntry } from "../data/games";
import { gameHref } from "../lib/router";
import { formatTokens, resolveAsset } from "../lib/format";
import { ThumbnailFallback } from "./ThumbnailFallback";
import { formatPlays } from "../lib/analytics";
import { StatusPill } from "./StatusPill";
import { ClockIcon, MultiplayerIcon, PlayIcon, TokenIcon } from "./icons";

export function GameThumb({ game, className = "" }: { game: GameEntry; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed || !game.thumbnail) {
    return <ThumbnailFallback title={game.title} seed={game.id} />;
  }
  return (
    <img
      src={resolveAsset(game.thumbnail)}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

export function GameCard({ game, plays }: { game: GameEntry; plays?: number }) {
  const hasStats = game.tokensUsed != null || Boolean(game.buildTime) || Boolean(plays);

  return (
    <a
      href={gameHref(game.id)}
      aria-label={`${game.title} by ${game.creator}`}
      className="group flex flex-col rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-sauce-500)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-canvas)]"
    >
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border-2 border-[var(--color-charcoal)] bg-[var(--color-surface-2)] transition-all duration-200 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_6px_0_0_var(--color-charcoal)] dark:border-black dark:group-hover:shadow-[0_6px_0_0_#000]">
        <GameThumb game={game} className="transition-transform duration-300 ease-out group-hover:scale-[1.03]" />

        <div className="absolute left-2.5 top-2.5 flex gap-1.5">
          <StatusPill status={game.status} className="shadow-sm" />
          {game.multiplayer && (
            <span className="inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wide text-white backdrop-blur-sm">
              <MultiplayerIcon />
              Multiplayer
            </span>
          )}
        </div>

        <span className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition duration-200 group-hover:bg-black/25 group-hover:opacity-100">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-[var(--color-charcoal)] bg-[var(--color-sauce-500)] px-4 py-2 font-display text-sm font-semibold text-white shadow-[0_3px_0_0_var(--color-charcoal)]">
            <PlayIcon className="h-4 w-4" />
            Play
          </span>
        </span>
      </div>

      <div className="mt-3 px-1">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="truncate font-display text-lg font-semibold leading-tight">
            {game.title}
          </h3>
          <span className="flex-shrink-0 text-sm text-[var(--color-muted)]">
            {game.creator}
          </span>
        </div>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[var(--color-muted)]">
          {game.tagline}
        </p>
        {hasStats && (
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-[var(--color-text)]/80">
            {Boolean(plays) && (
              <span className="inline-flex items-center gap-1">
                <PlayIcon className="h-3 w-3 text-[var(--color-sauce-500)]" />
                {formatPlays(plays!)}
              </span>
            )}
            {game.tokensUsed != null && (
              <span className="inline-flex items-center gap-1">
                <TokenIcon className="h-3.5 w-3.5 text-[var(--color-sauce-500)]" />
                {formatTokens(game.tokensUsed)} tokens
                {game.tokensWithCache != null && ` (${formatTokens(game.tokensWithCache)} with cache)`}
              </span>
            )}
            {game.buildTime && (
              <span className="inline-flex items-center gap-1">
                <ClockIcon className="h-3.5 w-3.5 text-[var(--color-sauce-500)]" />
                {game.buildTime}
              </span>
            )}
          </div>
        )}
      </div>
    </a>
  );
}
