# Homepage

Portfolio of Riego Jeremy Terte: https://riegojerey.github.io/Homepage/

A static Next.js 14 export (GitHub Pages, base path `/Homepage`). The UI uses OpenUI's React components and
`ThemeProvider`; every project is an OpenUI Lang program rendered by OpenUI's `Renderer`. There is no AI, model call,
API key or telemetry. `PRODUCT.md` says what the page may state.

## Run

```bash
npm install
npm run build      # static site in out/
npm test           # content tests; build-output tests need out/ first
npm run lint
node scripts/check-requests.mjs   # serves out/, fails on any non-local request or console error (needs Chromium from Playwright's cache)
```

Do not run `next dev` as a long-lived background job. Telemetry is off in CI (see `.github/workflows/deploy.yml`);
set `OPENUI_TELEMETRY_DISABLED=1 DO_NOT_TRACK=1 NEXT_TELEMETRY_DISABLED=1` locally before `npm install`.

## Where things are

- `src/content/projects/NN-slug.oui`: one OpenUI Lang program per project; the `NN` prefix sets the order.
- `src/openui/library.tsx`: the portfolio component library (`Project`, `Meta`, `Summary`, `Role`, `Stack`, `Shot`, `Diagram`, `Link`, `Links`).
- `src/openui/diagrams.tsx`: the inline SVG diagrams (`alpr`, `pid`).
- `src/tokens.ts`, `src/openui/theme.ts`: colour tokens (white and navy light, deep navy dark, one blue accent) and the OpenUI theme. Font: Inter via `next/font`.
- `src/app/page.tsx`: page shell (sticky sidebar with headline and contact buttons, fact row, Selected work, Experience, Skills, Contact).

## Add a project

1. Put images in `public/projects/` (WebP, with real width and height).
2. Add `src/content/projects/NN-name.oui` with the next number. Start from an existing file:
   `root = Project(title, meta, summary, stack, role?, [visuals], links?)`.
3. Any new outbound URL must be added to the allow-list in `tests/content.test.ts`.
4. `npm test`, then `npm run build`.

A new diagram needs an entry in `src/openui/diagrams.tsx`.
