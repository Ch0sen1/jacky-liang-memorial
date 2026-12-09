// @ts-check
import { defineConfig } from "astro/config";

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: "https://jiecailiang.me",
  // Emit index.html + zh.html (not zh/index.html) so existing links keep working.
  build: { format: "file", inlineStylesheets: "auto" },
  trailingSlash: "ignore",
  devToolbar: { enabled: false },
});
