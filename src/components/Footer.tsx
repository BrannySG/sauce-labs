export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-8 text-sm text-[var(--color-muted)] sm:flex-row sm:px-6">
        <p>
          <span className="font-display font-semibold text-[var(--color-text)]">
            Sauce Games
          </span>{" "}
          · free web games and experiments, cooked up in the open.
        </p>
        <p>Everything here runs in your browser.</p>
      </div>
    </footer>
  );
}
