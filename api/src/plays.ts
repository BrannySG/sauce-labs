// Hub play counter.
//
//   POST /api/v1/plays            { gameId, source? }  -> record one play
//   GET  /api/v1/plays                                 -> { plays: { [gameId]: total } }
//   GET  /api/v1/admin/plays?days=30                   -> per-game + daily breakdown
//
// Plays are counted when a visitor presses Play on the hub, so they work for
// every game without the game itself integrating anything. Repeat presses by
// the same visitor on the same game within DEDUPE_MINUTES count once.

import { saltedHash } from "./hash";
import { validateId, validateOptionalId } from "./validate";

const DEDUPE_MINUTES = 5;

export async function recordPlay(
  db: D1Database,
  request: Request,
  body: Record<string, unknown>,
  salt: string,
): Promise<{ counted: boolean }> {
  const gameId = validateId(body.gameId, "gameId");
  const source = validateOptionalId(body.source, "source");

  const day = new Date().toISOString().slice(0, 10);
  const visitorHash = await saltedHash(
    `${request.headers.get("CF-Connecting-IP") ?? ""}|${request.headers.get("User-Agent") ?? ""}|${day}`,
    salt,
  );

  const recent = await db
    .prepare(
      `SELECT 1 FROM plays
       WHERE game_id = ? AND visitor_hash = ? AND created_at > datetime('now', ?)
       LIMIT 1`,
    )
    .bind(gameId, visitorHash, `-${DEDUPE_MINUTES} minutes`)
    .first();
  if (recent) return { counted: false };

  await db
    .prepare("INSERT INTO plays (game_id, visitor_hash, source) VALUES (?, ?, ?)")
    .bind(gameId, visitorHash, source)
    .run();
  return { counted: true };
}

export async function playTotals(db: D1Database): Promise<Record<string, number>> {
  const { results } = await db
    .prepare("SELECT game_id, COUNT(*) AS n FROM plays GROUP BY game_id")
    .all<{ game_id: string; n: number }>();
  const totals: Record<string, number> = {};
  for (const row of results ?? []) totals[row.game_id] = row.n;
  return totals;
}

export async function playStats(db: D1Database, daysRaw: string | null) {
  const days = Math.min(Math.max(Number(daysRaw) || 30, 1), 365);
  const since = `-${days - 1} days`;

  const { results: games } = await db
    .prepare(
      `SELECT game_id,
              COUNT(*) AS total,
              COUNT(DISTINCT visitor_hash) AS unique_daily_visitors,
              SUM(created_at > datetime('now', '-1 days')) AS last_24h,
              SUM(created_at > datetime('now', '-7 days')) AS last_7d,
              SUM(created_at > datetime('now', '-30 days')) AS last_30d,
              MAX(created_at) AS last_played
       FROM plays GROUP BY game_id ORDER BY total DESC`,
    )
    .all();

  const { results: daily } = await db
    .prepare(
      `SELECT date(created_at) AS day, game_id, COUNT(*) AS n
       FROM plays WHERE created_at >= date('now', ?)
       GROUP BY day, game_id ORDER BY day`,
    )
    .bind(since)
    .all();

  return { days, games, daily };
}
