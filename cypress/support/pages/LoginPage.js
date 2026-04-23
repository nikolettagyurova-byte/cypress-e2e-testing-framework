/**
 * Light Page Object — navigation + element access only (no assertions here).
 */
class LoginPage {
  visit() {
    cy.visit('/login');
  }

  emailInput() {
    return cy.get('[data-qa="login-email"], form[action="/login"] input[name="email"]').first();
  }

  passwordInput() {
    return cy
      .get('[data-qa="login-password"], form[action="/login"] input[name="password"]')
      .first();
  }

  submitButton() {
    return cy
      .get('[data-qa="login-button"], form[action="/login"] button[type="submit"]')
      .first();
  }
}

module.exports = { LoginPage };
