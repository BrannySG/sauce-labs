import { useEffect, useState } from "react";

/**
 * Analytics for the hub.
 *
 * 1. Play counter: the Sauce API (Cloudflare Worker + D1, see /api) records a
 *    play when someone presses Play on a game page. Totals are public and
 *    shown on cards and game pages; the private breakdown is at #/stats.
 * 2. GoatCounter: privacy-friendly page-view analytics for the whole site.
 *    Set GOATCOUNTER_CODE to your GoatCounter site code to switch it on.
 */

export const API_BASE: string =
  import.meta.env.VITE_SAUCE_API ?? (import.meta.env.DEV ? "http://localhost:8787" : "https://api.saucegames.io");

/** Your GoatCounter code, i.e. the "xyz" in https://xyz.goatcounter.com. Empty = off. */
export const GOATCOUNTER_CODE = "";

// ---- Play counter ---------------------------------------------------------

const tracked = new Set<string>();

/** Record one play. Fire-and-forget; never throws. Once per game per page load. */
export function trackPlay(gameId: string): void {
  if (tracked.has(gameId)) return;
  tracked.add(gameId);
  try {
    void fetch(`${API_BASE}/api/v1/plays`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ gameId, source: "hub" }),
      keepalive: true,
    })
      .then((res) => {
        if (res.ok) {
          cachedCounts = cachedCounts ? { ...cachedCounts, [gameId]: (cachedCounts[gameId] ?? 0) + 1 } : cachedCounts;
          listeners.forEach((fn) => fn());
        }
      })
      .catch(() => {});
  } catch {
    // Analytics must never break the page.
  }
  countPageEvent(`play/${gameId}`, `Play: ${gameId}`);
}

type Counts = Record<string, number>;
let cachedCounts: Counts | null = null;
let inflight: Promise<void> | null = null;
const listeners = new Set<() => void>();

function loadCounts(): Promise<void> {
  if (!inflight) {
    inflight = fetch(`${API_BASE}/api/v1/plays`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { plays?: Counts } | null) => {
        cachedCounts = data?.plays ?? {};
        listeners.forEach((fn) => fn());
      })
      .catch(() => {
        cachedCounts = {};
      });
  }
  return inflight;
}

/** Public play totals per game id (null while loading). */
export function usePlayCounts(): Counts | null {
  const [, force] = useState(0);
  useEffect(() => {
    const fn = () => force((n) => n + 1);
    listeners.add(fn);
    void loadCounts();
    return () => {
      listeners.delete(fn);
    };
  }, []);
  return cachedCounts;
}

export function formatPlays(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M plays`;
  if (n >= 10_000) return `${Math.round(n / 1000)}K plays`;
  return `${n.toLocaleString()} ${n === 1 ? "play" : "plays"}`;
}

// ---- GoatCounter ----------------------------------------------------------

interface GoatCounter {
  count: (opts: { path: string; title?: string; event?: boolean }) => void;
}

declare global {
  interface Window {
    goatcounter?: GoatCounter & { no_onload?: boolean };
  }
}

/** Load GoatCounter once (if configured). Page views are counted per hash route. */
export function initGoatCounter(): void {
  if (!GOATCOUNTER_CODE || import.meta.env.DEV || document.getElementById("goatcounter")) return;
  window.goatcounter = { ...(window.goatcounter as GoatCounter), no_onload: true };
  const script = document.createElement("script");
  script.id = "goatcounter";
  script.async = true;
  script.src = "https://gc.zgo.at/count.js";
  script.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
  script.onload = () => countPageView();
  document.head.appendChild(script);
}

/** Count the current hash route as a page view (e.g. "/game/tileria"). */
export function countPageView(): void {
  const path = window.location.hash.replace(/^#/, "") || "/";
  window.goatcounter?.count?.({ path, title: document.title });
}

function countPageEvent(path: string, title: string): void {
  window.goatcounter?.count?.({ path, title, event: true });
}
