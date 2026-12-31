// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

// https://astro.build/config
export default defineConfig({
  // Links are made relative after the build (scripts/relativize.mjs), so no `base` is needed.
  site: process.env.SITE_URL || "https://ankitgupta1729.github.io",
  build: { assets: "bundle" },
  // The Ideas lab was renamed the Innovation Lab on 31 Dec 2026.
  redirects: { "/ideas": "/innovation", "/ideas/learn-from-mistakes": "/innovation/learn-from-mistakes", "/ideas/honest-ai-video": "/innovation/honest-ai-video", "/ideas/heat-alerts": "/innovation/heat-alerts", "/ideas/offline-tutor": "/innovation/offline-tutor" },
  integrations: [mdx(), react(), sitemap()],
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
      wrap: true,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
