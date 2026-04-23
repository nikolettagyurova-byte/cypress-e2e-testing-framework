# Cypress E2E Testing Framework

> **Local portfolio project.** Not currently published anywhere. Safe for clients to clone and run locally against a public demo SUT.

A portfolio-ready Cypress framework built around the same **multi-environment matrix pattern** I use in production — driven by shell env vars for `ENVIRONMENT`, `LANGUAGE`, `LOCATION`, `DEVICE` and `LOGIN_STATE`. Clean structure, no commented-out cruft, no hard-coded credentials.

---

## What it demonstrates

- **Config merge pattern** — a single `cypress.config.js` composes `base` + `environment` + `language` + `location` + `device` configs from `./config/*.js`, so one command line (`DEVICE=mobile LANGUAGE=FR npm run cy:run`) reshapes the whole run.
- **Locale-driven assertions** — test strings come from `cypress/fixtures/locales/<lang>.json`, loaded per spec via `cy.selectLanguageTexts()`. Switching language flips the expected copy without editing tests.
- **Geolocation stubbing** — `cy.setGeolocation()` injects `cf-ipcountry`, `X-Geoip2-Country-Code` and `Accept-Language` headers on every outbound request to the SUT host, so region-specific behavior can be verified without VPNs.
- **Device matrix** — viewport presets for desktop, laptop, tablet, mobile. Specs that break on mobile guard themselves (e.g. collapsed nav) rather than silently failing.
- **Session-cached auth** — disposable users registered via the public API and cached across specs with `cy.session`, so the checkout suite doesn't re-register on every spec.
- **API validation alongside UI** — `cy.request` for pure API assertions plus schema-shape checks.
- **HTML reports** — `cypress-mochawesome-reporter` wired in; screenshots embedded on failure.
- **Lint + format baked in** — ESLint (with `eslint-plugin-cypress`) and Prettier.

---

## Target SUT

[`automationexercise.com`](https://automationexercise.com) — a public practice site purpose-built for automation (has `/api/*` endpoints, `/api/createAccount`, `/api/verifyLogin`). English only. The `FR` language / `FR` location entries in the configs demonstrate **how** a multi-locale build would be wired in; assertions degrade gracefully on EN-only runs.

---

## Tech stack

| Area | Choice |
| --- | --- |
| Runner | Cypress 13 |
| Language | JavaScript (TypeScript deferred to v2) |
| Page Objects | Light classes under `cypress/support/pages/` |
| Fixtures | `cypress/fixtures/**/*.json` + `locales/<lang>.json` |
| Reports | `cypress-mochawesome-reporter` (HTML + JSON) |
| Matrix | `cross-env` + `dotenv` + `./config/*.js` |
| Lint / Format | ESLint + `eslint-plugin-cypress` + Prettier |

---

## Project structure

```
cypress-e2e-testing-framework/
├── config/
│   ├── base.config.js           # viewport defaults, retries, timeouts
│   ├── environment.config.js    # production | stage baseUrls per language
│   ├── language.config.js       # supported UI languages
│   ├── location.config.js       # country code + Accept-Language per region
│   └── device.config.js         # viewport presets
├── cypress.config.js            # merges all configs from process.env
├── cypress/
│   ├── e2e/
│   │   ├── auth/login.cy.js
│   │   ├── navigation/main-nav.cy.js
│   │   ├── search/product-search.cy.js
│   │   ├── cart/add-to-cart.cy.js
│   │   ├── checkout/checkout-happy-path.cy.js
│   │   └── api/products-api.cy.js
│   ├── fixtures/
│   │   ├── locales/{en,fr}.json
│   │   ├── users.json
│   │   └── products.json
│   └── support/
│       ├── commands.js          # acceptCookies, setGeolocation, sessionLoginAsNewUser, ...
│       ├── e2e.js               # global hooks, reporter register
│       └── pages/{LoginPage,ProductPage}.js
├── .env.example
├── .eslintrc.json / .prettierrc / .gitignore
├── package.json
└── README.md
```

---

## Setup

```bash
cp .env.example .env            # optional — shell vars override .env anyway
npm install
```

## Run

```bash
# Default run (EN / GB / desktop / production)
npm run cy:run

# Device variations
npm run test:mobile
npm run test:tablet

# Language / location variations
npm run test:fr                 # LANGUAGE=FR LOCATION=FR
npm run test:mobile:fr

# Or compose your own matrix
DEVICE=tablet LANGUAGE=FR LOCATION=DE npm run cy:run

# Feature suites
npm run test:auth
npm run test:search
npm run test:cart
npm run test:checkout
npm run test:api
npm run test:smoke

# Interactive
npm run cy:open
```

At run start the console prints the resolved matrix:

```
─── Cypress run matrix ─────────────────────────────
 ENVIRONMENT: production
 LANGUAGE:    FR
 LOCATION:    FR (FR)
 DEVICE:      mobile (390x844)
 LOGIN_STATE: false
 baseUrl:     https://automationexercise.com
────────────────────────────────────────────────────
```

---

## Custom commands

| Command | Purpose |
| --- | --- |
| `cy.acceptCookies()` | Clicks common cookie banners if present; no-op otherwise. |
| `cy.selectLanguageTexts()` | Loads `fixtures/locales/<LANGUAGE>.json` into `Cypress.env('texts')`. |
| `cy.setGeolocation()` | Stubs country / language headers on requests to the SUT host. |
| `cy.scrollToLoadContent()` | Lazy-load friendly scroll, capped to avoid infinite loops. |
| `cy.loginByUi(email, password)` | UI login + post-login assertion. |
| `cy.loginByApi(email, password)` | API login validation via `/api/verifyLogin`. |
| `cy.registerUserViaApi()` | Creates a disposable account; returns `{email, password}`. |
| `cy.sessionLoginAsNewUser()` | `cy.session`-cached register + UI login, keyed by language/location. |
| `cy.loginIfRequired()` | Session login only when `LOGIN_STATE=true`. |
| `cy.addProductToCart(index)` | Shorthand for listing → add-to-cart. |
| `cy.logConsoleErrors()` | Flushes captured uncaught exceptions to the run log. |

---

## Selector strategy

1. Prefer `[data-qa="..."]` (AutomationExercise exposes a few).
2. Fall back to stable structural selectors (`form[action="/login"] input[name="email"]`).
3. Only use text-matching for user-facing labels pulled from locale fixtures.
4. Never commit CSS-in-JS hashes or auto-generated class names.

---

## v1 scope (this repo)

- Multi-env config merge (environment / language / location / device / login state)
- Auth, navigation, search, cart, checkout, API suites
- Page Objects for login & product listing
- Locale fixtures for EN + FR scaffold
- HTML reports via mochawesome
- ESLint + Prettier + `.env.example`

## v2 backlog (intentionally deferred)

- TypeScript migration
- Visual regression (Percy or Playwright trace)
- GitHub Actions workflow with matrix (`device × language`)
- `cypress-axe` accessibility checks
- Docker image for reproducible local runs
- Component tests for a sample React widget

---

## Notes on running locally

Cypress requires an X / display environment for headed runs. If `cypress run` fails with a missing-library error in a container, install the dependencies listed in the [Cypress Linux prerequisites](https://docs.cypress.io/guides/getting-started/installing-cypress#Linux-Prerequisites) or use the official `cypress/included` Docker image.

---

## License

[MIT](./LICENSE) — portfolio use. Demo target (`automationexercise.com`) is a public practice site.
