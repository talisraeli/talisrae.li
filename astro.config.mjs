// @ts-check
import { defineConfig, envField } from "astro/config";

import mdx from "@astrojs/mdx";
import { satteri } from "@astrojs/markdown-satteri";

// https://astro.build/config
export default defineConfig({
  site: "https://talisrae.li",
  trailingSlash: "never",
  // Keep apostrophes and quotes as written instead of converting them to curly ones.
  env: {
    schema: {
      // Analytics IDs are public (they end up in the page), so they're client variables. Leave unset to disable them.
      PUBLIC_GA_MEASUREMENT_ID: envField.string({ context: "client", access: "public", optional: true }),
      PUBLIC_GTM_CONTAINER_ID: envField.string({ context: "client", access: "public", optional: true }),
      PUBLIC_CLARITY_PROJECT_ID: envField.string({ context: "client", access: "public", optional: true }),
      // The Negishot accessibility widget's code. Leave unset to disable the widget.
      PUBLIC_NEGISHOT_WIDGET_CODE: envField.string({ context: "client", access: "public", optional: true }),
    },
  },
  build: { inlineStylesheets: "auto" },
  vite: { build: { minify: true, cssMinify: true } },
  integrations: [
    mdx({
      processor: satteri({ features: { smartPunctuation: false } }),
      // Visual Studio's light and dark colors, switched with the site's theme by the code block styles in ProjectLayout.
      shikiConfig: { themes: { light: "light-plus", dark: "dark-plus" }, defaultColor: false },
    }),
  ],
});
