import { useEffect, type ReactNode } from "react";
import { GameCard } from "../components/GameCard";
import { GamePlayer } from "../components/GamePlayer";
import { StatusPill } from "../components/StatusPill";
import { ArrowLeftIcon, ClockIcon, MultiplayerIcon, TokenIcon } from "../components/icons";
import { games, type GameEntry } from "../data/games";
import { getNotesHtml } from "../data/notes";
import { formatDate, formatTokens } from "../lib/format";
import { homeHref } from "../lib/router";
import { formatPlays, usePlayCounts } from "../lib/analytics";

const DEVICE_LABEL: Record<NonNullable<GameEntry["recommendedDevice"]>, string> = {
  Any: "Desktop & mobile",
  Desktop: "Desktop",
  Mobile: "Mobile",
};

export function GamePage({ id }: { id: string }) {
  const game = games.find((entry) => entry.id === id);
  const plays = usePlayCounts();

  useEffect(() => {
    document.title = game ? `${game.title} by ${game.creator} · Sauce Games` : "Not found · Sauce Games";
    return () => {
      document.title = "Sauce Games · Experiments using fully agentic workflows";
    };
  }, [game]);

  if (!game) return <NotFound />;

  const notesHtml = getNotesHtml(game.id);
  const more = games.filter((entry) => entry.id !== game.id).slice(0, 3);
  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-6 sm:px-6 sm:pt-8" style={{ animation: "sauce-fade-in 200ms ease-out" }}>
      <a
        href={homeHref}
        className="inline-flex items-center gap-1.5 rounded-lg text-sm font-semibold text-[var(--color-muted)] transition hover:text-[var(--color-text)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-sauce-500)]"
      >
        <ArrowLeftIcon />
        All games
      </a>

      <header className="mb-6 mt-4">
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill status={game.status} />
          {game.multiplayer && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-surface-2)] px-2.5 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wide">
              <MultiplayerIcon />
              Multiplayer
            </span>
          )}
        </div>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {game.title}
        </h1>
        <p className="mt-1 text-lg text-[var(--color-muted)]">
          by <CreatorName game={game} />
        </p>
      </header>

      <GamePlayer game={game} />

      <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-14">
        <article>
          <p className="font-display text-xl font-medium leading-relaxed sm:text-2xl">{game.tagline}</p>
          {notesHtml ? (
            <>
              <h2 className="mt-10 flex items-center gap-3 font-display text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent-text)]">
                The ramble
                <span className="h-0.5 flex-1 rounded bg-[var(--color-border)]" />
              </h2>
              <div className="ramble mt-5" dangerouslySetInnerHTML={{ __html: notesHtml }} />
            </>
          ) : null}
        </article>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <FactsCard game={game} />
        </aside>
      </div>

      {more.length > 0 && (
        <section className="mt-20" aria-label="More games">
          <h2 className="mb-6 font-display text-2xl font-bold">More from the kitchen</h2>
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((entry) => (
              <GameCard key={entry.id} game={entry} plays={plays?.[entry.id]} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function CreatorName({ game }: { game: GameEntry }) {
  if (!game.creatorUrl) {
    return <span className="font-semibold text-[var(--color-text)]">{game.creator}</span>;
  }
  return (
    <a
      href={game.creatorUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="font-semibold text-[var(--color-text)] underline decoration-[var(--color-sauce-500)] decoration-2 underline-offset-4"
    >
      {game.creator}
    </a>
  );
}

function FactsCard({ game }: { game: GameEntry }) {
  const plays = usePlayCounts()?.[game.id];
  const hasBuildStats = game.tokensUsed != null || Boolean(game.buildTime);

  return (
    <div className="overflow-hidden rounded-2xl border-2 border-[var(--color-charcoal)] bg-[var(--color-surface)] sauce-shadow dark:border-black">
      {hasBuildStats && (
        <div className="grid grid-cols-2 divide-x-2 divide-[var(--color-charcoal)] border-b-2 border-[var(--color-charcoal)] bg-[var(--color-sauce-500)] text-white dark:divide-black dark:border-black">
          <BigStat
            icon={<TokenIcon className="h-4 w-4" />}
            label="Tokens used"
            value={game.tokensUsed != null ? formatTokens(game.tokensUsed) : "–"}
            title={game.tokensUsed != null ? `${game.tokensUsed.toLocaleString()} tokens` : undefined}
            note={
              game.tokensWithCache != null ? `${formatTokens(game.tokensWithCache)} with cache` : undefined
            }
          />
          <BigStat icon={<ClockIcon className="h-4 w-4" />} label="Build time" value={game.buildTime ?? "–"} />
        </div>
      )}

      <dl className="divide-y divide-[var(--color-border)] px-5 text-sm">
        <Fact label="Made by">
          <CreatorName game={game} />
        </Fact>
        <Fact label="Status">{game.status}</Fact>
        {Boolean(plays) && <Fact label="Played">{formatPlays(plays!)}</Fact>}
        {game.recommendedDevice && <Fact label="Plays best on">{DEVICE_LABEL[game.recommendedDevice]}</Fact>}
        {game.multiplayer && <Fact label="Players">Multiplayer</Fact>}
        {game.updatedAt && <Fact label="Updated">{formatDate(game.updatedAt)}</Fact>}
        {game.builtWith && game.builtWith.length > 0 && (
          <Fact label="Built with">
            <span className="flex flex-wrap justify-end gap-1.5">
              {game.builtWith.map((tool) => (
                <span key={tool} className="rounded-md bg-[var(--color-surface-2)] px-2 py-0.5 text-xs font-semibold">
                  {tool}
                </span>
              ))}
            </span>
          </Fact>
        )}
        {game.sourceUrl && (
          <Fact label="Source">
            <a
              href={game.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline decoration-[var(--color-sauce-500)] decoration-2 underline-offset-4"
            >
              View code
            </a>
          </Fact>
        )}
      </dl>
    </div>
  );
}

function BigStat({
  icon,
  label,
  value,
  title,
  note,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  title?: string;
  note?: string;
}) {
  return (
    <div className="px-5 py-4" title={title}>
      <p className="flex items-center gap-1.5 text-[0.6875rem] font-semibold uppercase tracking-wider text-white/85">
        {icon}
        {label}
      </p>
      <p className="mt-1 font-display text-2xl font-bold leading-tight">{value}</p>
      {note && <p className="mt-1 text-xs font-medium">{note}</p>}
    </div>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 py-3">
      <dt className="flex-shrink-0 text-[var(--color-muted)]">{label}</dt>
      <dd className="text-right font-medium">{children}</dd>
    </div>
  );
}

function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <h1 className="font-display text-4xl font-bold">This one's not on the menu.</h1>
      <p className="mt-3 text-[var(--color-muted)]">We couldn't find that game. It may have been renamed or retired.</p>
      <a
        href={homeHref}
        className="mt-8 inline-flex h-11 items-center gap-2 rounded-xl border-2 border-[var(--color-charcoal)] bg-[var(--color-sauce-500)] px-5 font-semibold text-white sauce-shadow"
      >
        <ArrowLeftIcon />
        Back to all games
      </a>
    </div>
  );
}
