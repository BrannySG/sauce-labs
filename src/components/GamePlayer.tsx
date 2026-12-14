import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { GameEntry } from "../data/games";
import { GameThumb } from "./GameCard";
import { trackPlay } from "../lib/analytics";
import { CloseIcon, ExternalIcon, FullscreenIcon, PlayIcon, RestartIcon } from "./icons";

// Tallest the inline player gets, so the toolbar stays on screen.
const MAX_STAGE_HEIGHT = "min(72dvh, 820px)";

function getRatio(game: GameEntry): { w: number; h: number } | null {
  if (game.aspectRatio) {
    const [w, h] = game.aspectRatio.split("/").map((part) => Number(part.trim()));
    if (w > 0 && h > 0) return { w, h };
  }
  if (game.orientation === "portrait") return { w: 9, h: 16 };
  if (game.orientation === "landscape") return { w: 16, h: 9 };
  return null; // responsive: fill the stage
}

function getFrameStyle(game: GameEntry, full: boolean): CSSProperties {
  if (full) return { width: "100%", height: "100%" };
  const ratio = getRatio(game);
  if (!ratio) return { width: "100%", height: MAX_STAGE_HEIGHT };
  return {
    aspectRatio: `${ratio.w} / ${ratio.h}`,
    width: `min(100%, calc(${MAX_STAGE_HEIGHT} * ${ratio.w} / ${ratio.h}))`,
  };
}

const toolbarButton =
  "inline-flex h-10 items-center justify-center gap-2 rounded-xl border-2 border-[var(--color-charcoal)] bg-[var(--color-surface)] px-3.5 text-sm font-semibold text-[var(--color-text)] sauce-shadow transition active:translate-y-[2px] active:shadow-none hover:bg-[var(--color-surface-2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-sauce-500)] dark:border-black";

/**
 * Inline game player. Shows the thumbnail as a preview until the visitor
 * presses Play (so opening a page doesn't boot the game), then embeds the
 * game in an iframe. Fullscreen uses the Fullscreen API where available,
 * and falls back to a fixed full-viewport mode (e.g. iPhone Safari).
 */
export function GamePlayer({ game }: { game: GameEntry }) {
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [nativeFull, setNativeFull] = useState(false);
  const [pseudoFull, setPseudoFull] = useState(false);
  const [frameKey, setFrameKey] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const isFull = nativeFull || pseudoFull;

  // Count a play the first time the game is started on this page.
  useEffect(() => {
    if (playing) trackPlay(game.id);
  }, [playing, game.id]);

  // Reset when navigating between games.
  useEffect(() => {
    setPlaying(false);
    setLoaded(false);
    setPseudoFull(false);
  }, [game.id]);

  useEffect(() => {
    const onChange = () => setNativeFull(document.fullscreenElement === stageRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useEffect(() => {
    if (!pseudoFull) return;
    document.body.classList.add("player-fullscreen");
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPseudoFull(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("player-fullscreen");
      window.removeEventListener("keydown", onKey);
    };
  }, [pseudoFull]);

  const enterFullscreen = useCallback(() => {
    setPlaying(true);
    const el = stageRef.current;
    if (el && document.fullscreenEnabled && el.requestFullscreen) {
      el.requestFullscreen().catch(() => setPseudoFull(true));
      // Some embedded browsers accept the request but never actually go
      // fullscreen; fall back to the in-page version if nothing happened.
      window.setTimeout(() => {
        if (document.fullscreenElement !== el) setPseudoFull(true);
      }, 500);
    } else {
      setPseudoFull(true);
    }
  }, []);

  const exitFullscreen = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setPseudoFull(false);
  }, []);

  const restart = () => {
    setLoaded(false);
    setPlaying(true);
    setFrameKey((key) => key + 1);
  };

  return (
    <div>
      <div
        ref={stageRef}
        className={
          isFull
            ? "fixed inset-0 z-[60] flex items-center justify-center bg-black"
            : `relative flex items-center justify-center overflow-hidden rounded-2xl border-2 border-[var(--color-charcoal)] bg-[var(--color-stage)] dark:border-black ${
                playing ? "" : "aspect-video w-full"
              }`
        }
        style={!isFull && !playing ? { maxHeight: MAX_STAGE_HEIGHT } : undefined}
      >
        {!playing ? (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 flex h-full w-full items-center justify-center focus:outline-none"
            aria-label={`Play ${game.title}`}
          >
            <GameThumb game={game} className="absolute inset-0" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10 transition group-hover:from-black/60" />
            <span className="relative flex flex-col items-center gap-3">
              <span className="grid h-20 w-20 place-items-center rounded-full border-[3px] border-[var(--color-charcoal)] bg-[var(--color-sauce-500)] text-white shadow-[0_5px_0_0_var(--color-charcoal)] transition duration-200 group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-white/70 sm:h-24 sm:w-24">
                <PlayIcon className="ml-1 h-9 w-9 sm:h-11 sm:w-11" />
              </span>
              <span className="rounded-full bg-black/50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur-sm">
                Play in browser
              </span>
            </span>
          </button>
        ) : (
          <div
            className={`relative overflow-hidden bg-black ${isFull ? "" : "max-w-full"}`}
            style={getFrameStyle(game, isFull)}
          >
            {!loaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/70">
                <span
                  className="block h-9 w-9 rounded-full border-[3px] border-white/15 border-t-[var(--color-sauce-500)]"
                  style={{ animation: "sauce-spin 800ms linear infinite" }}
                  aria-hidden="true"
                />
                <span className="text-xs uppercase tracking-widest">Loading {game.title}…</span>
              </div>
            )}
            <iframe
              key={frameKey}
              src={game.playUrl}
              title={`${game.title} by ${game.creator}`}
              onLoad={() => setLoaded(true)}
              allow="fullscreen; gamepad; autoplay; clipboard-write; accelerometer; gyroscope; microphone"
              allowFullScreen
              className="relative h-full w-full border-0"
            />
          </div>
        )}

        {isFull && (
          <button
            type="button"
            onClick={exitFullscreen}
            aria-label="Exit fullscreen"
            title="Exit fullscreen (Esc)"
            className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white/80 opacity-60 backdrop-blur-sm transition hover:opacity-100 focus:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <CloseIcon />
          </button>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        {!playing ? (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className={`${toolbarButton} !bg-[var(--color-sauce-500)] !text-white hover:!bg-[var(--color-sauce-600)]`}
          >
            <PlayIcon />
            Play
          </button>
        ) : (
          <button type="button" onClick={restart} className={toolbarButton}>
            <RestartIcon />
            Restart
          </button>
        )}
        <button type="button" onClick={enterFullscreen} className={toolbarButton}>
          <FullscreenIcon active={false} />
          Fullscreen
        </button>
        <a href={game.playUrl} target="_blank" rel="noopener noreferrer" className={toolbarButton}>
          <ExternalIcon />
          <span className="hidden sm:inline">Open in new tab</span>
          <span className="sm:hidden">New tab</span>
        </a>
        {game.controls && (
          <p className="ml-auto text-sm text-[var(--color-muted)]">
            <span className="font-semibold text-[var(--color-text)]">Controls:</span> {game.controls}
          </p>
        )}
      </div>
    </div>
  );
}
