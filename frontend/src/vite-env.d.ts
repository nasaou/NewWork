/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of the Laravel API, including the /api suffix. */
  readonly VITE_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
