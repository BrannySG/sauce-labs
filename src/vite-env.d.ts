/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Override the Sauce API base URL (defaults: localhost:8787 in dev, api.saucegames.io in prod). */
  readonly VITE_SAUCE_API?: string;
}
