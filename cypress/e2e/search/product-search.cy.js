/// <reference types="cypress" />

const { ProductPage } = require('../../support/pages/ProductPage');
const { t, tRegex } = require('../../support/locales');

describe(`Product search [${Cypress.env('LANGUAGE')}]`, () => {
  const productPage = new ProductPage();

  beforeEach(() => {
    productPage.visit();
    cy.acceptCookies();
  });

  it('filters products using a search term from the current language pack', () => {
    const [term] = t('search.terms');

    productPage.searchInput().clear().type(term);
    productPage.searchSubmit().click();

    cy.get('.productinfo').should('have.length.greaterThan', 0);

    // The EN SUT returns product names in English — only assert term match on EN.
    if (Cypress.env('LANGUAGE') === 'EN') {
      cy.get('.productinfo p')
        .first()
        .invoke('text')
        .then((txt) => expect(txt.toLowerCase()).to.include(term.toLowerCase()));
    }
  });

  it('picks a random term and validates non-empty results or localized empty state', () => {
    const terms = t('search.terms');
    const term = terms[Math.floor(Math.random() * terms.length)];
    const emptyStateRegex = tRegex('search.noResults');

    cy.task('log', `Random search term: ${term}`);
    productPage.searchInput().clear().type(term);
    productPage.searchSubmit().click();

    cy.get('body').then(($body) => {
      const hasResults = $body.find('.productinfo').length > 0;
      const hasEmptyState = emptyStateRegex.test($body.text());
      expect(hasResults || hasEmptyState, 'either results or empty state should render').to.be.true;
    });
  });
});
