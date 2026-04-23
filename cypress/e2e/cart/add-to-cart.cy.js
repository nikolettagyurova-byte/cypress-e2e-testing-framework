/// <reference types="cypress" />

const { ProductPage } = require('../../support/pages/ProductPage');
const { tRegex } = require('../../support/locales');

describe(`Cart — add item [${Cypress.env('DEVICE')}]`, () => {
  const productPage = new ProductPage();

  beforeEach(() => {
    productPage.visit();
    cy.acceptCookies();
  });

  it('adds the first visible product to the cart', () => {
    productPage.addFirstProductToCart();
    cy.get('.modal-content').should('be.visible').and('match', tRegex('cart.added'));
    cy.get('.modal-content .btn-success').contains(tRegex('cart.viewCart')).click();
    cy.url().should('include', '/view_cart');
    cy.get('#cart_info_table').should('be.visible');
  });

  it('adds a product by index (light variation)', () => {
    cy.fixture('products').then((data) => {
      const idx = data.randomPickIndex[1] ?? 1;
      productPage.addProductToCartByIndex(idx);
      cy.get('.modal-content').contains(tRegex('cart.added')).should('be.visible');
    });
  });
});
