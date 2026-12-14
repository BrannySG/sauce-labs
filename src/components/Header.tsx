import { ThemeToggle } from "./ThemeToggle";
import type { Theme } from "../hooks/useTheme";
import { homeHref } from "../lib/router";
import { resolveAsset } from "../lib/format";

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-[var(--color-canvas)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href={homeHref}
          aria-label="Sauce Games home"
          className="group flex items-center gap-2.5 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-sauce-500)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-canvas)]"
        >
          <img
            src={resolveAsset("/brand/apple-touch-icon.png")}
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 rounded-xl border-2 border-[var(--color-charcoal)] transition-transform duration-200 group-hover:-rotate-6 dark:border-black"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.45rem] font-bold tracking-tight">
              SAUCE
            </span>
            <span className="font-display text-[0.62rem] font-semibold tracking-[0.42em] text-[var(--color-muted)]">
              GAMES
            </span>
          </span>
        </a>

        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </header>
  );
}
