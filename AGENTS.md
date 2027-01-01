# Homepage (agent notes)

Riego Jeremy Terte's portfolio, https://riegojerey.github.io/Homepage/. A static Next.js 14 export on
GitHub Pages under base path `/Homepage`, built on OpenUI (`@openuidev/react-lang` +
`@openuidev/react-components`). Projects are OpenUI Lang programs rendered at build time. No AI calls,
no API keys, no telemetry.

**Before any content or design change, read `PRODUCT.md`.** It lists the only facts the page may state,
the audience (companies looking to hire, scanning for seconds) and the must-nots. `README.md` covers layout and how to
add a project.

## Commands (all run and passing on this host, 2026-12-30, Node 22.24, npm 12.2)

Set `OPENUI_TELEMETRY_DISABLED=1 DO_NOT_TRACK=1 NEXT_TELEMETRY_DISABLED=1` in the shell first (CI sets
them in `.github/workflows/deploy.yml`).

| Task | Command | Result at baseline |
|---|---|---|
| Install | `npm ci` | |
| Build | `npm run build` | ~17 s; `prebuild` regenerates `src/app/openui-components.css`; output in `out/`; First Load JS 159 kB |
| Test | `npm test` | 55 passed (2 files). The `out/index.html` tests are skipped when `out/` is missing, so build first |
| Lint | `npm run lint` | no warnings or errors |
| Typecheck | covered by `npm run build` | see Known issues for bare `tsc` |
| Browser check | `node scripts/check-requests.mjs [--shots <dir>]` | needs `out/`; CLS 0.000 desktop light/dark and mobile, no non-local requests, no console errors, no horizontal overflow |
| Link-preview image | `node scripts/make-og.mjs` | needs `out/`; rewrites `public/og.png` (1200x630) with the built Inter; rebuild after |

Done means: build, `npm test`, lint and `check-requests.mjs` all pass, and `git status` shows no change
to `src/app/openui-components.css` unless you added a component to `scripts/gen-openui-css.mjs`.

Never run `next dev` as a long-lived job. For a visual check, build and use `check-requests.mjs --shots`
(screenshots at 1440x900 and 390x844, light and dark).

## Where things are

- `src/content/projects/NN-slug.oui`: one project per file; `NN` sets the order and must stay
  contiguous from 01 (tested).
- `src/openui/library.tsx`: the components the `.oui` files may use (`Project`, `Meta`, `Summary`,
  `Role`, `Stack`, `Shot`, `Diagram`, `Link`, `Links`). Extend this before writing page JSX. A project's first
  `Shot` is its lead (full card width, capped at its real width): make it a crop that is readable at that size and
  point `full` at the uncropped image.
- `src/openui/diagrams.tsx`: inline SVG diagrams for hardware projects (`alpr`, `pid`).
- `src/tokens.ts`, `src/openui/theme.ts`: white/navy (light) and deep navy (dark) tokens; Inter via `next/font`.
- `src/app/page.tsx`: page shell. `src/site/`: Nav, Skills, ProjectView, Providers, Icons.
- `scripts/gen-openui-css.mjs`: pre-renders OpenUI's runtime (goober) CSS into a static stylesheet so
  the first paint is styled. Using a new OpenUI component means adding its `*.styles.mjs` there.
- `tests/content.test.ts`: parses every `.oui` file; holds the outbound URL allow-list.
- `tests/build-output.test.ts`: checks `out/` (base-path prefixes, assets exist, no tapin, no % skills).

## Rules that tests or reviews enforce

- Every new outbound URL goes into the allow-list in `tests/content.test.ts`.
- Plain `<img>` tags need `process.env.NEXT_PUBLIC_BASE_PATH` (Next does not prefix them); every
  root-relative `src`/`href` must start with `/Homepage/`.
- Images: WebP in `public/projects/` with real width and height.
- No hardware photos exist: hardware projects get a diagram captioned as a diagram.
- tapin is private: no tapin text, files or links anywhere in `out/`.
- The old `src/editable-stuff/resume.pdf` (home address, birth date, phone numbers, referees' numbers)
  must never be re-added or linked. It was purged from all history on 2026-12-30.

## Git and deploy

- Branch `main`; a push to `main` deploys via GitHub Actions (`deploy.yml`: Node 20, `npm ci`,
  `npm run build`, upload `out/`). Pushing is publishing: only with the owner's approval.
- History was rewritten on 2026-12-30 (git filter-repo) to remove the old resume PDF. Clones made
  before that must be deleted and re-cloned, never pulled and pushed (that would put the file back).
- Commit messages: short imperative summary, optional `File: detail` prefix (see `git log`).
- `.scratch/` (design research, review shots, measurement scripts) is excluded via `.git/info/exclude`.

## Known issues

- Bare `npx tsc --noEmit` reports 3 TS2802 errors in `tests/build-output.test.ts` (iterating
  `matchAll`/`Set` with `"target": "es5"` in `tsconfig.json`). `next build`'s own type check passes and
  CI does not run bare `tsc`. Not fixed yet; raising `target` (e.g. `es2017`) would clear it.
