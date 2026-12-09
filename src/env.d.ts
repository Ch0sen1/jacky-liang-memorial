/// <reference types="astro/client" />

interface ImportMetaEnv {
  /** Counter namespace override, set by `npm run build:test`. */
  readonly PUBLIC_COUNTER_NS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
