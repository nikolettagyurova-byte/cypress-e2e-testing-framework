/**
 * Supported UI languages — mapped to locale fixture packs under
 * `cypress/fixtures/locales/<lang>.json`. Accessible in tests via
 * `Cypress.env('LANGUAGE')` and `cy.selectLanguageTexts()`.
 */
const supported = ['EN', 'FR'];

function resolveLanguage(raw) {
  const code = String(raw || 'EN').toUpperCase();
  return supported.includes(code) ? code : 'EN';
}

module.exports = { supported, resolveLanguage };
