const { defineConfig } = require('cypress');
require('dotenv').config();

const base = require('./config/base.config');
const { resolveBaseUrl } = require('./config/environment.config');
const { resolveLanguage } = require('./config/language.config');
const { resolveLocation } = require('./config/location.config');
const { resolveDevice } = require('./config/device.config');

const ENVIRONMENT = String(process.env.ENVIRONMENT || 'production').toLowerCase();
const LANGUAGE = resolveLanguage(process.env.LANGUAGE);
const LOCATION = resolveLocation(process.env.LOCATION);
const DEVICE = resolveDevice(process.env.DEVICE);
const LOGIN_STATE = String(process.env.LOGIN_STATE || 'false').toLowerCase();

const baseUrl = resolveBaseUrl({ environment: ENVIRONMENT, language: LANGUAGE });

// Surface the resolved matrix at run start — makes CI logs self-documenting.
console.log('─── Cypress run matrix ─────────────────────────────');
console.log(` ENVIRONMENT: ${ENVIRONMENT}`);
console.log(` LANGUAGE:    ${LANGUAGE}`);
console.log(` LOCATION:    ${LOCATION.code} (${LOCATION.countryCode})`);
console.log(` DEVICE:      ${DEVICE.name} (${DEVICE.viewportWidth}x${DEVICE.viewportHeight})`);
console.log(` LOGIN_STATE: ${LOGIN_STATE}`);
console.log(` baseUrl:     ${baseUrl}`);
console.log('────────────────────────────────────────────────────');

module.exports = defineConfig({
  ...base,
  viewportWidth: DEVICE.viewportWidth,
  viewportHeight: DEVICE.viewportHeight,
  env: {
    ENVIRONMENT,
    LANGUAGE,
    LOCATION: LOCATION.code,
    COUNTRY_CODE: LOCATION.countryCode,
    ACCEPT_LANGUAGE: LOCATION.acceptLanguage,
    DEVICE: DEVICE.name,
    LOGIN_STATE,
  },
  e2e: {
    baseUrl,
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/e2e.js',
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      on('task', {
        log(message) {
          // eslint-disable-next-line no-console
          console.log(message);
          return null;
        },
      });
      return config;
    },
  },
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    charts: true,
    reportPageTitle: 'E2E Test Report',
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
    reportDir: 'cypress/reports',
    overwrite: false,
    html: true,
    json: true,
  },
});
