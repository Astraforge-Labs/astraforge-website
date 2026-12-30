# Architecture

Astro static output, shared Base layout and EntryCard component, CSS variables for dark/light themes and accessible semantic HTML. Astro content loaders validate Markdown, then generate directory and detail pages from collections. RSS and robots are static endpoints; sitemap integration generates the sitemap. No server-side runtime, data collection, or third-party scripts.

Cloudflare Pages serves dist/ and applies public/_headers. GitHub Actions checks formatting, types, build and Chromium desktop/mobile browser tests. The dependency lockfile makes installation repeatable. The canonical origin comes from SITE_URL. Social previews use the organisation's existing Galactic Emblem asset.

The lockfile includes scoped dependency overrides for SVGO's CSS parser/selector dependency chain, used during builds, to resolve vulnerabilities reported by npm audit. Re-evaluate the overrides when Astro or SVGO upstream updates their ranges; validate the build and browser test suite before changing them.
