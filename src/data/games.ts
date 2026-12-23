/** "Playable" is for finished-enough games and shows no badge; everything else is badged. */
export type GameStatus = "Prototype" | "Playable" | "Tiny Toy" | "WIP" | "Archived";

export type GameOrientation = "portrait" | "landscape" | "responsive";

export type RecommendedDevice = "Mobile" | "Desktop" | "Any";

export interface GameEntry {
  id: string;
  title: string;
  creator: string;
  tagline: string;
  status: GameStatus;
  thumbnail: string;
  playUrl: string;
  orientation: GameOrientation;
  /**
   * Optional CSS aspect-ratio override (e.g. "3 / 2", "16 / 10").
   * Use when the game's UI needs a different shape than the orientation
   * default (16/9 for landscape, 9/16 for portrait) — for example if the
   * default produces empty bands or internal scrollbars at the container
   * size.
   */
  aspectRatio?: string;
  recommendedDevice?: RecommendedDevice;
  /** Marks games that can only be played with others (shows a Multiplayer tag). */
  multiplayer?: boolean;
  updatedAt?: string;

  // ---- Build stats (all optional; shown on cards and the game page) ----

  /**
   * Total AI tokens spent building the game, e.g. 2_400_000: input + output +
   * cache writes, as measured by the Sauce Games dev tracker (`devtrack.mjs hub`).
   */
  tokensUsed?: number;
  /**
   * The same total plus cache reads: the conversation so far, re-read from cache
   * on every model call. Much larger than `tokensUsed`; shown next to it.
   */
  tokensWithCache?: number;
  /**
   * Human dev time, e.g. "12.5 hours": time spent prompting, measured from the
   * session logs by the Sauce Games dev tracker (`devtrack.mjs hub`), not calendar days.
   */
  buildTime?: string;
  /** Tools / models / engines, e.g. ["Claude Code", "Phaser", "Vite"]. */
  builtWith?: string[];
  /** Short controls hint shown next to the player, e.g. "WASD to move, Space to jump". */
  controls?: string;
  /** Optional link for the creator's name (portfolio, X, itch, GitHub…). */
  creatorUrl?: string;
  /** Optional source code link. */
  sourceUrl?: string;
}

/**
 * The long-form write-up for each game lives in
 * `src/content/games/<id>.md` — see `src/data/notes.ts`.
 */

const gameEntries: GameEntry[] = [
  {
    id: "rolling-factory",
    title: "Rolling Factory",
    creator: "Alykia",
    tagline: "Build the machine, refine the stones — place Refiners, Enlargers, Redirectors and Duplicators as stones tumble down a cave, and tap them for bonus coins.",
    status: "WIP",
    thumbnail: "/games/rolling-factory/thumb.jpg",
    playUrl: "https://alykia.github.io/rolling-factory/",
    orientation: "portrait",
    recommendedDevice: "Any",
    updatedAt: "2026-12-14",
    controls: "Tap moving stones for coins, BUILD to place components",
    sourceUrl: "https://github.com/alykia/rolling-factory",
  },
  {
    id: "merge-your-towers",
    title: "Merge Your Towers",
    creator: "Branny",
    tagline: "Summon, merge, defend — unbox towers, merge matching pairs into stronger ones, and hold the path through endless waves.",
    status: "Prototype",
    thumbnail: "/games/merge-your-towers/thumb.jpg",
    playUrl: "https://merge-your-towers.branny.workers.dev/",
    orientation: "portrait",
    recommendedDevice: "Mobile",
    updatedAt: "2026-09-08",
    builtWith: ["Codex", "Three.js"],
    controls: "Tap to summon and reveal, drag matching towers together to merge",
  },
  {
    id: "rogue-paper-scissors",
    title: "Rogue Paper Scissors",
    creator: "Branny",
    tagline: "Rock Paper Scissors grows teeth — commit a card in secret, clash, draft new tricks, and outplay the bot.",
    status: "Prototype",
    thumbnail: "/games/rogue-paper-scissors/thumb.jpg",
    playUrl: "https://rps.saucegames.io/",
    orientation: "landscape",
    recommendedDevice: "Desktop",
    updatedAt: "2026-08-08",
    builtWith: ["PixiJS", "TypeScript", "Vite"],
    controls: "Click a card or press 1–5, R to rematch, M to mute",
  },
  {
    id: "sort-the-forge",
    title: "Sort the Forge",
    creator: "Branny",
    tagline: "A portal spits ore into your dungeon — sort copper, iron and gold, smelt it, and grow a first-person forge tycoon.",
    status: "Prototype",
    thumbnail: "/games/sort-the-forge/thumb.jpg",
    playUrl: "https://sort-the-forge.branny.workers.dev/",
    orientation: "landscape",
    recommendedDevice: "Desktop",
    updatedAt: "2026-12-14",
    buildTime: "13.5 hours",
    tokensUsed: 35_400_000,
    tokensWithCache: 1_630_000_000,
    builtWith: ["Claude Code", "Three.js (WebGPU)", "Rapier", "Blender"],
    controls: "WASD to move, mouse to look, left click to pick up and deposit, Tab for upgrades",
  },
  {
    id: "launch-your-egg",
    title: "Launch Your Egg",
    creator: "Branny",
    tagline: "Fire an egg out of a cannon, soar as far as you can, splat, and hatch a pet — then upgrade the cannon and go again.",
    status: "WIP",
    thumbnail: "/games/launch-your-egg/thumb.jpg",
    playUrl: "https://launch-your-egg.branny.workers.dev/",
    orientation: "portrait",
    recommendedDevice: "Mobile",
    updatedAt: "2026-12-14",
    buildTime: "30 hours",
    tokensUsed: 49_400_000,
    tokensWithCache: 1_810_000_000,
    builtWith: ["Claude Code", "Codex", "Three.js", "Blender"],
    controls: "Tap LAUNCH, then tap again in the gold zone",
  },
  {
    id: "yoink",
    title: "Project: Yoink!",
    creator: "Alykia",
    tagline: "Pilot a little UFO over a moonlit farm and beam up everything that isn't nailed down — cows, cars, people — while keeping Suspicion low.",
    status: "Prototype",
    thumbnail: "/games/yoink/thumb.jpg",
    playUrl: "https://alykia.github.io/ufo-prototype/",
    orientation: "portrait",
    recommendedDevice: "Mobile",
    updatedAt: "2026-09-08",
    builtWith: ["Three.js"],
    controls: "Hold and drag to steer, keep holding over a target to beam it up",
    sourceUrl: "https://github.com/alykia/ufo-prototype",
  },
  {
    id: "lottotd",
    title: "LottoTD Survivors",
    creator: "Branny",
    tagline: "Survive endless waves as a lucky number — build towers, level up, and outlast the swarm.",
    status: "Prototype",
    thumbnail: "/games/lottotd/thumb.jpg",
    playUrl: "https://lottotd-survivors.pages.dev/",
    orientation: "landscape",
    recommendedDevice: "Any",
    updatedAt: "2026-07-09",
  },
  {
    id: "tileria",
    title: "Tileria",
    creator: "Branny",
    tagline: "Gather, craft, and explore a cozy fantasy world — woodcutting, mining, and magical clearings await.",
    status: "Prototype",
    thumbnail: "/games/tileria/thumb.jpg",
    playUrl: "https://tileria.saucegames.io/#/game",
    orientation: "landscape",
    recommendedDevice: "Any",
    updatedAt: "2026-07-09",
  },
  {
    id: "horse-fishing",
    title: "Horse Fishing Game",
    creator: "Qasim",
    tagline: "Cast off as a cheerful horse on a raft — reel in minnows, complete quests, and upgrade your bait.",
    status: "Prototype",
    thumbnail: "/games/horse-fishing/thumb.jpg",
    playUrl: "https://qasimali9001.github.io/HorseFishingGame/",
    orientation: "landscape",
    recommendedDevice: "Any",
    updatedAt: "2026-06-08",
  },
  {
    id: "millionaire-royale",
    title: "Millionaire Royale",
    creator: "Branny",
    tagline: "Enter the hot seat in a multiplayer quiz battle royale — last one standing wins a (fictional) $1,000,000.",
    status: "Playable",
    thumbnail: "/games/millionaire-royale/thumb.jpg",
    playUrl: "https://millionaire.saucegames.io/",
    orientation: "landscape",
    recommendedDevice: "Any",
    multiplayer: true,
    updatedAt: "2026-06-05",
  },
  {
    id: "tap-to-bounce",
    title: "Tap to Bounce",
    creator: "Alykia",
    tagline: "Tap to bounce, hold to charge — chase the pink portal across neon arcade levels.",
    status: "Prototype",
    thumbnail: "/games/tap-to-bounce/thumb.jpg",
    playUrl: "https://alykia.github.io/tap-to-bounce/",
    orientation: "portrait",
    recommendedDevice: "Any",
    updatedAt: "2026-05-27",
  },
  {
    id: "vibe-tetris",
    title: "Vibe Tetris",
    creator: "Branny",
    tagline: "A simple falling-block prototype built as a web game experiment.",
    status: "Prototype",
    thumbnail: "/games/vibe-tetris/thumb.jpg",
    playUrl: "https://brannysg.github.io/vibe-tetris/",
    orientation: "landscape",
    aspectRatio: "4 / 3",
    recommendedDevice: "Any",
    updatedAt: "2026-05-27",
  },
  {
    id: "merge-for-brainrots",
    title: "Merge for Brainrots",
    creator: "Paulo Corona",
    tagline: "Tap, spawn, and merge unhinged Italian brainrot creatures into ever-bigger forms.",
    status: "Prototype",
    thumbnail: "/games/merge-for-brainrots/thumb.jpg",
    playUrl: "https://paulocorona.github.io/vibe-merge-brainrot/",
    orientation: "landscape",
    recommendedDevice: "Any",
    updatedAt: "2026-05-27",
  },
  {
    id: "crimson-ascent",
    title: "Crimson Ascent",
    creator: "Alykia",
    tagline: "Climb a gothic cathedral as a vampire heroine — dash, wall-jump, and shoot through the night.",
    status: "Prototype",
    thumbnail: "/games/crimson-ascent/thumb.jpg",
    playUrl: "https://alykia.github.io/crimson-ascent/",
    orientation: "portrait",
    recommendedDevice: "Desktop",
    updatedAt: "2026-05-28",
  },
  {
    id: "tetris-roguelike",
    title: "Tetris Rogue-Like",
    creator: "Qasim",
    tagline: "Stack tetrominoes to attack an AI rival — a roguelike twist on the classic falling-block game.",
    status: "Prototype",
    thumbnail: "/games/tetris-roguelike/thumb.jpg",
    playUrl: "https://qasimali9001.github.io/TetrisRogueLikeThingy/",
    orientation: "landscape",
    recommendedDevice: "Desktop",
    updatedAt: "2026-05-29",
  },
  {
    id: "typerogue",
    title: "TypeRogue",
    creator: "Damon",
    tagline: "Type enemy names to strike them down as you fight through a cursed dungeon — a typing roguelike.",
    status: "Prototype",
    thumbnail: "/games/typerogue/thumb.jpg",
    playUrl: "https://damonsg.github.io/Vibe-TypeRogue/",
    orientation: "landscape",
    recommendedDevice: "Desktop",
    updatedAt: "2026-05-29",
  },
  {
    id: "tap-for-brainrots",
    title: "Tap for Brainrots",
    creator: "Branny",
    tagline: "Tap chests, collect loot, and keep the idle grind going in this chaotic brainrot clicker.",
    status: "Prototype",
    thumbnail: "/games/tap-for-brainrots/thumb.jpg",
    playUrl: "https://brannysg.github.io/TapForBrainrots/",
    orientation: "portrait",
    recommendedDevice: "Any",
    updatedAt: "2026-05-30",
  },
  {
    id: "dont-stop-pop",
    title: "Don't Stop Pop",
    creator: "Lei",
    tagline: "Pop as many balloons as you can before they float away in this bright party-themed tap challenge.",
    status: "Prototype",
    thumbnail: "/games/dont-stop-pop/thumb.jpg",
    playUrl: "https://leisumyi.github.io/Don-t-Stop-Pop-/",
    orientation: "portrait",
    recommendedDevice: "Mobile",
    updatedAt: "2026-06-02",
  },
  {
    id: "little-burglars",
    title: "Little Burglars",
    creator: "Branny",
    tagline: "Build a tiny burglar, dress them up, throw them about and line up your crew, ready for the big heist.",
    status: "WIP",
    thumbnail: "/games/little-burglars/thumb.jpg",
    playUrl: "https://little-burglars.branny.workers.dev/",
    orientation: "responsive",
    recommendedDevice: "Any",
    updatedAt: "2026-12-15",
    buildTime: "59 hours",
    tokensUsed: 233_500_000,
    tokensWithCache: 9_030_000_000,
    builtWith: ["Codex", "Three.js", "Blender"],
    controls: "Tap parts to wear them, drag to turn, drag the burglar to throw",
  },
  {
    id: "snipe-all-animals",
    title: "Snipe All Animals Astra",
    creator: "Branny",
    tagline: "Line up a moving fox, roll for a bigger catch and earn a longer shot into the valley.",
    status: "Prototype",
    thumbnail: "/games/snipe-all-animals/thumb.png",
    playUrl: "https://snipe-all-animals.pages.dev/",
    orientation: "portrait",
    recommendedDevice: "Mobile",
    updatedAt: "2026-12-22",
    builtWith: ["Codex", "Three.js", "Vite"],
    controls: "Drag to aim, slide to zoom and tap Fire when the reticle turns green. Hold Fire and drag for one-thumb shots.",
  },
  {
    id: "snipe-all-animals-claude",
    title: "Snipe All Animals Claude",
    creator: "Branny",
    tagline: "Zoom down a canyon of roaming animals, fire, and ride the bullet while the dice set your luck.",
    status: "Prototype",
    thumbnail: "/games/snipe-all-animals-claude/thumb.png",
    playUrl: "https://snipe-all-animals-claude.pages.dev/",
    orientation: "portrait",
    recommendedDevice: "Mobile",
    updatedAt: "2026-12-22",
    buildTime: "51 minutes",
    tokensUsed: 27_800_000,
    tokensWithCache: 470_000_000,
    builtWith: ["Claude Code", "Three.js", "Vite"],
    controls: "Drag to look and slide to zoom. Hold Shoot, slide to line up, then let go. A quick tap fires when the ring is green.",
  },
];

/** Newest games first; same-day entries keep later additions ahead. */
export const games: GameEntry[] = [...gameEntries]
  .map((game, index) => ({ game, index }))
  .sort((a, b) => {
    const dateA = a.game.updatedAt ?? "";
    const dateB = b.game.updatedAt ?? "";
    if (dateA !== dateB) return dateB.localeCompare(dateA);
    return b.index - a.index;
  })
  .map(({ game }) => game);
