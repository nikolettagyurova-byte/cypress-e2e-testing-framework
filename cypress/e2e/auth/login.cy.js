/// <reference types="cypress" />

const { LoginPage } = require('../../support/pages/LoginPage');
const { tRegex } = require('../../support/locales');

describe(`Authentication [${Cypress.env('LANGUAGE')} / ${Cypress.env('LOCATION')} / ${Cypress.env('DEVICE')}]`, () => {
  const loginPage = new LoginPage();

  it('rejects invalid credentials with a localized error message', () => {
    cy.fixture('users').then((users) => {
      loginPage.visit();
      cy.acceptCookies();
      loginPage.emailInput().clear().type(users.invalidLogin.email);
      loginPage.passwordInput().clear().type(users.invalidLogin.password, { log: false });
      loginPage.submitButton().click();

      cy.get('form[action="/login"] p').should('match', tRegex('auth.invalidMessage'));
    });
  });

  it('registers a disposable user via API and logs in via UI', () => {
    cy.registerUserViaApi().then(({ email, password }) => {
      cy.loginByApi(email, password);
      cy.loginByUi(email, password);
    });
  });

  afterEach(() => cy.logConsoleErrors());
});
