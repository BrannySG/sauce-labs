const base = "h-4 w-4";

export function PlayIcon({ className = base }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.1-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
    </svg>
  );
}

export function TokenIcon({ className = base }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
      <path d="M10 1.5a.75.75 0 0 1 .67.41l1.9 3.85 4.24.62a.75.75 0 0 1 .42 1.28l-3.07 2.99.72 4.23a.75.75 0 0 1-1.09.79L10 13.67l-3.79 2a.75.75 0 0 1-1.09-.8l.72-4.22-3.07-3a.75.75 0 0 1 .42-1.27l4.24-.62 1.9-3.85A.75.75 0 0 1 10 1.5Z" />
    </svg>
  );
}

export function ClockIcon({ className = base }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm.75-13a.75.75 0 0 0-1.5 0v5c0 .2.08.39.22.53l3 3a.75.75 0 1 0 1.06-1.06l-2.78-2.78V5Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function MultiplayerIcon({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
      <path d="M7 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM14.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM1.615 16.428a1.224 1.224 0 0 1-.569-1.175 6.002 6.002 0 0 1 11.908 0c.058.467-.172.92-.57 1.174A9.953 9.953 0 0 1 7 18a9.953 9.953 0 0 1-5.385-1.572ZM14.5 16h-.106c.07-.297.088-.611.048-.933a7.47 7.47 0 0 0-1.588-3.755 4.502 4.502 0 0 1 5.874 2.636.818.818 0 0 1-.36.98A7.465 7.465 0 0 1 14.5 16Z" />
    </svg>
  );
}

export function ExternalIcon({ className = base }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
      <path d="M11 3a1 1 0 1 0 0 2h2.586L8.293 10.293a1 1 0 0 0 1.414 1.414L15 6.414V9a1 1 0 1 0 2 0V4a1 1 0 0 0-1-1h-5Z" />
      <path d="M5 5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-3a1 1 0 1 0-2 0v3H5V7h3a1 1 0 0 0 0-2H5Z" />
    </svg>
  );
}

export function RestartIcon({ className = base }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M15.31 11.42a5.5 5.5 0 0 1-9.2 2.47l-.33-.32h2.47a.75.75 0 0 0 0-1.5H4.24a.75.75 0 0 0-.75.75v4.01a.75.75 0 0 0 1.5 0v-2.03l.31.31a7 7 0 0 0 11.71-3.14.75.75 0 0 0-1.45-.39Zm1.23-3.72a.75.75 0 0 0 .22-.53V3.15a.75.75 0 0 0-1.5 0v2.03l-.31-.31A7 7 0 0 0 3.24 8.01a.75.75 0 0 0 1.45.39 5.5 5.5 0 0 1 9.2-2.47l.31.31h-2.46a.75.75 0 0 0 0 1.5h3.99a.75.75 0 0 0 .53-.22Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function ArrowLeftIcon({ className = base }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M17 10a.75.75 0 0 1-.75.75H5.61l4.17 3.96a.75.75 0 1 1-1.04 1.08l-5.5-5.25a.75.75 0 0 1 0-1.08l5.5-5.25a.75.75 0 1 1 1.04 1.08L5.6 9.25h10.65A.75.75 0 0 1 17 10Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function FullscreenIcon({ active, className = base }: { active: boolean; className?: string }) {
  if (active) {
    return (
      <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
        <path d="M8 3.75A.75.75 0 0 0 7.25 3a.75.75 0 0 0-.75.75v2.75H3.75a.75.75 0 0 0 0 1.5h3.5A.75.75 0 0 0 8 7.25v-3.5ZM12 3.75a.75.75 0 0 1 1.5 0V6.5h2.75a.75.75 0 0 1 0 1.5h-3.5a.75.75 0 0 1-.75-.75v-3.5ZM3.75 12a.75.75 0 0 0 0 1.5H6.5v2.75a.75.75 0 0 0 1.5 0v-3.5a.75.75 0 0 0-.75-.75h-3.5ZM12.75 12a.75.75 0 0 0-.75.75v3.5a.75.75 0 0 0 1.5 0V13.5h2.75a.75.75 0 0 0 0-1.5h-3.5Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
      <path d="M3.75 3a.75.75 0 0 0-.75.75v3.5a.75.75 0 0 0 1.5 0V4.5h2.75a.75.75 0 0 0 0-1.5h-3.5ZM12.25 3a.75.75 0 0 0 0 1.5h3.25v2.75a.75.75 0 0 0 1.5 0v-3.5a.75.75 0 0 0-.75-.75h-4ZM3 12.75a.75.75 0 0 1 1.5 0V15.5h2.75a.75.75 0 0 1 0 1.5h-3.5a.75.75 0 0 1-.75-.75v-3.5ZM16.25 12a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-.75.75h-4a.75.75 0 0 1 0-1.5h3.25v-2.75a.75.75 0 0 1 .75-.75Z" />
    </svg>
  );
}

export function CloseIcon({ className = base }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M4.47 4.47a.75.75 0 0 1 1.06 0L10 8.94l4.47-4.47a.75.75 0 1 1 1.06 1.06L11.06 10l4.47 4.47a.75.75 0 1 1-1.06 1.06L10 11.06l-4.47 4.47a.75.75 0 0 1-1.06-1.06L8.94 10 4.47 5.53a.75.75 0 0 1 0-1.06Z"
        clipRule="evenodd"
      />
    </svg>
  );
}
