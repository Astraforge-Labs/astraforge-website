# AstraForge Labs website

Static public website for the independent, not-for-profit AI research initiative. Astro, TypeScript, Markdown and CSS. No database, accounts or paid runtime.

## Local development

Install Node 24 and Git. Clone into a separate workspace (on Windows, e.g. D:\AstraForgeLabs\Website). To keep npm cache off C: set `$env:npm_config_cache="D:\AstraForgeLabs\npm-cache"` before installing, and set PLAYWRIGHT_BROWSERS_PATH to a D: folder before installing Playwright browsers.

```sh
npm ci
npm run dev
npm run lint
npm run check
npm run build
npx playwright install chromium
npm test
```

The static output is in dist/. See [deployment](docs/DEPLOYMENT.md), [content authoring](docs/CONTENT.md) and [architecture](docs/ARCHITECTURE.md).

The website code is MIT licensed; the name, emblem and branding assets are excluded from that licence. Linked repositories have their own licences.
