import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { games } from "../data/games";
import { API_BASE, GOATCOUNTER_CODE } from "../lib/analytics";
import { formatDate } from "../lib/format";
import { gameHref } from "../lib/router";

const TOKEN_KEY = "sauce-admin-token";

interface GameRow {
  game_id: string;
  total: number;
  unique_daily_visitors: number;
  last_24h: number;
  last_7d: number;
  last_30d: number;
  last_played: string | null;
}

interface StatsResponse {
  ok: boolean;
  error?: string;
  days: number;
  games: GameRow[];
  daily: Array<{ day: string; game_id: string; n: number }>;
}

/** Private analytics page at #/stats. Needs the API's ADMIN_TOKEN (kept in this browser only). */
export function StatsPage() {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) ?? "");
  const [draft, setDraft] = useState("");
  const [days, setDays] = useState(30);
  const [data, setData] = useState<StatsResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = "Stats · Sauce Games";
  }, []);

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/v1/admin/plays?days=${days}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = (await res.json()) as StatsResponse;
      if (!res.ok || !json.ok) {
        if (res.status === 401) {
          localStorage.removeItem(TOKEN_KEY);
          setToken("");
        }
        throw new Error(json.error ?? `Request failed (${res.status})`);
      }
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't load stats");
    } finally {
      setLoading(false);
    }
  }, [token, days]);

  useEffect(() => {
    void load();
  }, [load]);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const value = draft.trim();
    if (!value) return;
    localStorage.setItem(TOKEN_KEY, value);
    setToken(value);
    setDraft("");
  };

  if (!token) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 sm:px-6">
        <h1 className="font-display text-3xl font-bold">Stats</h1>
        <p className="mt-2 text-[var(--color-muted)]">Enter the admin token to see play stats. It's saved in this browser only.</p>
        {error && <p className="mt-4 text-sm font-medium text-[var(--color-accent-text)]">{error}</p>}
        <form onSubmit={onSubmit} className="mt-6 flex gap-2">
          <input
            type="password"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Admin token"
            autoComplete="off"
            className="h-11 flex-1 rounded-xl border-2 border-[var(--color-charcoal)] bg-[var(--color-surface)] px-3 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-sauce-500)] dark:border-black"
          />
          <button type="submit" className="h-11 rounded-xl border-2 border-[var(--color-charcoal)] bg-[var(--color-sauce-500)] px-4 font-semibold text-white sauce-shadow dark:border-black">
            Open
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-bold">Stats</h1>
          <p className="mt-1 text-[var(--color-muted)]">Plays counted when someone presses Play on the hub.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          {[7, 30, 90].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDays(d)}
              aria-pressed={days === d}
              className={`h-9 rounded-lg border-2 border-[var(--color-charcoal)] px-3 font-semibold dark:border-black ${
                days === d ? "bg-[var(--color-charcoal)] text-[var(--color-cream)] dark:bg-[var(--color-cream)] dark:text-[var(--color-charcoal)]" : "bg-[var(--color-surface)]"
              }`}
            >
              {d} days
            </button>
          ))}
          {GOATCOUNTER_CODE && (
            <a
              href={`https://${GOATCOUNTER_CODE}.goatcounter.com`}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 rounded-lg border-2 border-[var(--color-charcoal)] bg-[var(--color-surface)] px-3 font-semibold leading-8 dark:border-black"
            >
              Page views (GoatCounter) ↗
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              localStorage.removeItem(TOKEN_KEY);
              setToken("");
              setData(null);
            }}
            className="h-9 px-2 text-[var(--color-muted)] underline underline-offset-4"
          >
            Sign out
          </button>
        </div>
      </div>

      {error && <p className="mt-6 text-sm font-medium text-[var(--color-accent-text)]">{error}</p>}
      {loading && !data && <p className="mt-6 text-[var(--color-muted)]">Loading…</p>}
      {data && <StatsBody data={data} />}
    </div>
  );
}

function StatsBody({ data }: { data: StatsResponse }) {
  const titles = useMemo(() => new Map(games.map((g) => [g.id, g.title])), []);
  const totals = data.games.reduce(
    (acc, row) => ({
      total: acc.total + row.total,
      d1: acc.d1 + (row.last_24h ?? 0),
      d7: acc.d7 + (row.last_7d ?? 0),
      d30: acc.d30 + (row.last_30d ?? 0),
    }),
    { total: 0, d1: 0, d7: 0, d30: 0 },
  );

  // Daily totals, filling in days with no plays.
  const series = useMemo(() => {
    const byDay = new Map<string, number>();
    for (const row of data.daily) byDay.set(row.day, (byDay.get(row.day) ?? 0) + row.n);
    const out: Array<{ day: string; n: number }> = [];
    const today = new Date();
    for (let i = data.days - 1; i >= 0; i -= 1) {
      const d = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - i));
      const key = d.toISOString().slice(0, 10);
      out.push({ day: key, n: byDay.get(key) ?? 0 });
    }
    return out;
  }, [data]);
  const max = Math.max(1, ...series.map((s) => s.n));

  // Include listed games with zero plays so nothing is missing.
  const rows: GameRow[] = [
    ...data.games,
    ...games
      .filter((g) => !data.games.some((row) => row.game_id === g.id))
      .map((g) => ({ game_id: g.id, total: 0, unique_daily_visitors: 0, last_24h: 0, last_7d: 0, last_30d: 0, last_played: null })),
  ];

  return (
    <>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Tile label="All-time plays" value={totals.total} />
        <Tile label="Last 24 hours" value={totals.d1} />
        <Tile label="Last 7 days" value={totals.d7} />
        <Tile label="Last 30 days" value={totals.d30} />
      </div>

      <section className="mt-8 rounded-2xl border-2 border-[var(--color-charcoal)] bg-[var(--color-surface)] p-5 sauce-shadow dark:border-black">
        <h2 className="font-display text-lg font-semibold">Plays per day · last {data.days} days</h2>
        <div className="mt-4 flex h-40 items-end gap-[2px]" role="img" aria-label={`Daily plays over the last ${data.days} days`}>
          {series.map((s) => (
            <div key={s.day} className="group relative flex h-full flex-1 items-end" title={`${formatDate(s.day)}: ${s.n}`}>
              <div
                className="w-full rounded-t-sm bg-[var(--color-sauce-500)] transition group-hover:bg-[var(--color-sauce-600)]"
                style={{ height: `${(s.n / max) * 100}%`, minHeight: s.n ? 2 : 0 }}
              />
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-xs text-[var(--color-muted)]">
          <span>{formatDate(series[0].day)}</span>
          <span>Peak: {max === 1 && !series.some((s) => s.n) ? 0 : max}/day</span>
          <span>{formatDate(series[series.length - 1].day)}</span>
        </div>
      </section>

      <section className="mt-8 overflow-x-auto rounded-2xl border-2 border-[var(--color-charcoal)] bg-[var(--color-surface)] sauce-shadow dark:border-black">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-[var(--color-surface-2)] text-left text-xs uppercase tracking-wider text-[var(--color-muted)]">
            <tr>
              <th className="px-4 py-3">Game</th>
              <th className="px-4 py-3 text-right">All time</th>
              <th className="px-4 py-3 text-right">24h</th>
              <th className="px-4 py-3 text-right">7d</th>
              <th className="px-4 py-3 text-right">30d</th>
              <th className="px-4 py-3 text-right" title="Distinct visitor-days (privacy-safe, resets daily)">Players</th>
              <th className="px-4 py-3 text-right">Last played</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {rows.map((row) => (
              <tr key={row.game_id}>
                <td className="px-4 py-3 font-semibold">
                  {titles.has(row.game_id) ? (
                    <a href={gameHref(row.game_id)} className="underline decoration-[var(--color-sauce-500)] decoration-2 underline-offset-4">
                      {titles.get(row.game_id)}
                    </a>
                  ) : (
                    <span className="text-[var(--color-muted)]">{row.game_id} (unlisted)</span>
                  )}
                </td>
                <td className="px-4 py-3 text-right font-display text-base font-bold">{row.total.toLocaleString()}</td>
                <td className="px-4 py-3 text-right">{row.last_24h ?? 0}</td>
                <td className="px-4 py-3 text-right">{row.last_7d ?? 0}</td>
                <td className="px-4 py-3 text-right">{row.last_30d ?? 0}</td>
                <td className="px-4 py-3 text-right">{row.unique_daily_visitors}</td>
                <td className="px-4 py-3 text-right text-[var(--color-muted)]">
                  {row.last_played ? formatDate(row.last_played.slice(0, 10)) : "–"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}

function Tile({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border-2 border-[var(--color-charcoal)] bg-[var(--color-surface)] px-4 py-3 sauce-shadow dark:border-black">
      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">{label}</p>
      <p className="mt-1 font-display text-3xl font-bold">{value.toLocaleString()}</p>
    </div>
  );
}
