/**
 * Reusable Cypress commands.
 * Sections are grouped by purpose; selectors live in page objects under ./pages.
 */

const { LoginPage } = require('./pages/LoginPage');
const { ProductPage } = require('./pages/ProductPage');
const { tRegex } = require('./locales');

// ─── Cookies & generic UI helpers ─────────────────────────────────────────────

Cypress.Commands.add('acceptCookies', () => {
  cy.get('body', { log: false }).then(($body) => {
    const selectors = [
      '#onetrust-accept-btn-handler',
      '#cookie-accept',
      'button[aria-label*="Accept" i]',
    ];
    const hit = selectors.find((s) => $body.find(s).length > 0);
    if (hit) {
      cy.get(hit).click({ force: true });
    }
  });
});

Cypress.Commands.add('scrollToLoadContent', (maxLoops = 6) => {
  function step(loopsLeft) {
    cy.window({ log: false }).then((win) => {
      const prev = win.document.body.scrollHeight;
      win.scrollTo(0, prev);
      // eslint-disable-next-line cypress/no-unnecessary-waiting -- intentional lazy-load pause
      cy.wait(500, { log: false });
      cy.window({ log: false }).then((w2) => {
        if (loopsLeft > 0 && w2.document.body.scrollHeight > prev) {
          step(loopsLeft - 1);
        }
      });
    });
  }
  step(maxLoops);
});

// ─── Locales: pick fixture pack for the current run language ─────────────────

Cypress.Commands.add('selectLanguageTexts', () => {
  const lang = String(Cypress.env('LANGUAGE') || 'EN').toLowerCase();
  // Load EN once as a fallback pack — lets UI assertions tolerate an EN-only
  // demo SUT when the run matrix is set to a non-English language.
  return cy.fixture('locales/en').then((en) => {
    Cypress.env('enTexts', en);
    return cy.fixture(`locales/${lang}`).then((texts) => {
      Cypress.env('texts', texts);
      cy.task('log', `Locale pack loaded: ${texts.locale} (fallback: EN)`);
      return texts;
    });
  });
});

// ─── Geolocation: stub country header on requests to the SUT host ────────────

Cypress.Commands.add('setGeolocation', () => {
  const countryCode = Cypress.env('COUNTRY_CODE') || 'GB';
  const acceptLanguage = Cypress.env('ACCEPT_LANGUAGE') || 'en-GB,en;q=0.9';
  const host = new URL(Cypress.config('baseUrl')).hostname;

  cy.intercept({ url: '**', hostname: host }, (req) => {
    req.headers['cf-ipcountry'] = countryCode;
    req.headers['X-Geoip2-Country-Code'] = countryCode;
    req.headers['Accept-Language'] = acceptLanguage;
    req.continue();
  }).as('setGeolocation');
});

// ─── Authentication ──────────────────────────────────────────────────────────

Cypress.Commands.add('loginByUi', (email, password) => {
  const page = new LoginPage();
  page.visit();
  page.emailInput().clear().type(email, { log: false });
  page.passwordInput().clear().type(password, { log: false });
  page.submitButton().click();
  cy.url().should('include', '/account');
  cy.contains(tRegex('auth.loggedInAs')).should('be.visible');
});

Cypress.Commands.add('loginByApi', (email, password) => {
  cy.request({
    method: 'POST',
    url: '/api/verifyLogin',
    form: true,
    body: { email, password },
  }).then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body).to.have.property('responseCode', 200);
  });
});

Cypress.Commands.add('registerUserViaApi', (overrides = {}) => {
  const ts = Date.now();
  const email = overrides.email || `ae_portfolio_${ts}@mailinator.com`;
  const password = overrides.password || 'Portfolio1!';
  const location = String(Cypress.env('LOCATION') || 'GB').toUpperCase();
  const countryName =
    { GB: 'United Kingdom', FR: 'France', DE: 'Germany', US: 'United States', BG: 'Canada' }[
      location
    ] || 'United Kingdom';

  return cy
    .request({
      method: 'POST',
      url: '/api/createAccount',
      form: true,
      body: {
        name: 'Portfolio User',
        email,
        password,
        title: 'Mr',
        birth_date: '10',
        birth_month: 'May',
        birth_year: '1990',
        firstname: 'Portfolio',
        lastname: 'QA',
        company: 'Portfolio',
        address1: '1 Test Street',
        address2: '',
        country: countryName,
        zipcode: '12345',
        state: 'N/A',
        city: 'Demo City',
        mobile_number: '5551234567',
      },
    })
    .then((res) => {
      expect(res.status).to.eq(201);
      expect(res.body.responseCode).to.eq(201);
      return { email, password };
    });
});

Cypress.Commands.add('sessionLoginAsNewUser', () => {
  const key = `ae-new-user-${Cypress.env('LANGUAGE')}-${Cypress.env('LOCATION')}`;
  cy.session(
    key,
    () => {
      cy.registerUserViaApi().then(({ email, password }) => {
        cy.loginByUi(email, password);
      });
    },
    { cacheAcrossSpecs: true }
  );
});

Cypress.Commands.add('loginIfRequired', () => {
  const required = String(Cypress.env('LOGIN_STATE')).toLowerCase() === 'true';
  if (!required) {
    cy.task('log', 'LOGIN_STATE=false — running in guest mode');
    return;
  }
  cy.sessionLoginAsNewUser();
});

// ─── Cart helpers ────────────────────────────────────────────────────────────

Cypress.Commands.add('addProductToCart', (index = 0) => {
  const page = new ProductPage();
  page.visit();
  page.addProductToCartByIndex(index);
});

// ─── Console errors: collect and surface at end of a spec ────────────────────

let consoleErrors = [];

Cypress.on('uncaught:exception', (err, runnable) => {
  consoleErrors.push({
    test: runnable?.title || 'unknown',
    message: err.message,
  });
  return false;
});

Cypress.Commands.add('logConsoleErrors', () => {
  if (consoleErrors.length === 0) {
    cy.task('log', 'No uncaught exceptions detected.');
    return;
  }
  consoleErrors.forEach((e) => cy.task('log', `[console] ${e.test}: ${e.message}`));
  consoleErrors = [];
});
