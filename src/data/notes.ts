import { marked } from "marked";

/**
 * Per-game write-ups ("the ramble") live as Markdown files in
 * `src/content/games/<game-id>.md`. Files starting with `_` (like the
 * template) are ignored. They are bundled at build time — no fetches.
 */
const files = import.meta.glob("../content/games/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const notesById = new Map<string, string>();
for (const [path, raw] of Object.entries(files)) {
  const name = path.split("/").pop()!.replace(/\.md$/, "");
  if (name.startsWith("_")) continue;
  if (raw.trim()) notesById.set(name, raw);
}

/** Rendered HTML for a game's write-up, or null if there isn't one yet. */
export function getNotesHtml(id: string): string | null {
  const raw = notesById.get(id);
  if (!raw) return null;
  return marked.parse(raw, { async: false, gfm: true, breaks: false });
}

export function hasNotes(id: string): boolean {
  return notesById.has(id);
}
