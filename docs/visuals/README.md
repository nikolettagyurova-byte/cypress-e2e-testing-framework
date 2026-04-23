# Visuals (local only)

Screenshots / GIFs captured from your own local runs. Nothing here is uploaded
by the project. The goal is to make the **multi-environment matrix** and the
**locale-driven assertions** visible at a glance when someone opens the repo.

> Keep every visual under ~1 MB and use consistent 16:9 cropping. PNG for
> static shots, GIF (or short MP4) for flows.

## What to capture

### 1. Run matrix banner (highest priority)

The first thing the console prints when a run starts — proof that env vars
actually reshape the run.

```
─── Cypress run matrix ─────────────────────────────
 ENVIRONMENT: production
 LANGUAGE:    FR
 LOCATION:    DE (DE)
 DEVICE:      mobile (390x844)
 LOGIN_STATE: false
 baseUrl:     https://automationexercise.com
────────────────────────────────────────────────────
```

Capture **two variants** side by side to make the matrix story obvious:

- `matrix-default.png` — default `npm run cy:run` (EN / GB / desktop)
- `matrix-fr-mobile.png` — `DEVICE=mobile LANGUAGE=FR LOCATION=FR npm run cy:run`

### 2. Locale-driven assertions

Show that the same spec asserts different copy per language pack
(`cypress/fixtures/locales/{en,fr}.json`) without any test edits.

- `locale-en-pass.png` — Mochawesome detail of a test matching `search.terms[0] = "dress"` and `cart.added = "Added!"`
- `locale-fr-pass.png` — same spec, `LANGUAGE=FR`, matching `search.terms[0] = "robe"` and `cart.added = "Ajouté !"` (via `tRegex` EN fallback on the EN-only SUT)

### 3. Device matrix

One screenshot per viewport preset from `config/device.config.js`:

- `device-desktop.png` — 1280×800 full listing
- `device-tablet.png` — 1024×768 listing
- `device-mobile.png` — 390×844 with the mobile-nav guard in `main-nav.cy.js`

### 4. Checkout happy path

- `checkout-flow.gif` — short (≤ 15 s) recording of
  `npm run test:checkout` end-to-end, with the terminal matrix banner visible
  at the start.

### 5. Reports & failure evidence

- `mochawesome-summary.png` — HTML report header with pass/fail counts
- `mochawesome-suite.png` — one expanded suite showing per-test duration
- `failure-screenshot.png` — an intentionally failing assertion + its auto-captured screenshot (demonstrates the `screenshotOnRunFailure` wiring)

### 6. Feature-suite runs

One terminal screenshot per top-level script, to show suite isolation:

- `run-auth.png`, `run-search.png`, `run-cart.png`, `run-checkout.png`, `run-api.png`

## Naming convention

```
<topic>-<variant>.png       # matrix-fr-mobile.png
<topic>-<variant>.gif       # checkout-flow-en.gif
```

Lowercase, hyphenated, no spaces, no timestamps in filenames (git history is
the source of truth for "when").

## Linking from the root README

Once a visual lives here, reference it from `../../README.md` under the
relevant section (e.g. the **Run matrix banner** output block). Example:

```markdown
![Run matrix — FR / mobile](docs/visuals/matrix-fr-mobile.png)
```

## How to capture quickly

- Terminal banner: run any `npm run test:*` and screenshot the first ~8 lines
  of output. Works on macOS with `Cmd+Shift+4` (area).
- Mochawesome report: after a run, open `cypress/reports/html/index.html` and
  screenshot the summary header.
- GIFs: record with Kap / CleanShot / QuickTime, export as GIF ≤ 15 s @ 10 fps.

## Not in this folder

- Real user data, real order numbers, real email addresses — if one leaks into
  a screenshot, redact it (solid block) before committing.
- Anything captured against a non-demo SUT — this repo targets
  `automationexercise.com` only.
