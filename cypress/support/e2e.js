require('./commands');
require('cypress-mochawesome-reporter/register');

beforeEach(() => {
  cy.selectLanguageTexts();
  cy.setGeolocation();
});
