/// <reference types="cypress" />

const { ProductPage } = require('../../support/pages/ProductPage');
const { tRegex } = require('../../support/locales');

describe(`Checkout — happy path [${Cypress.env('LOCATION')} / ${Cypress.env('DEVICE')}]`, () => {
  const productPage = new ProductPage();

  beforeEach(() => {
    cy.sessionLoginAsNewUser();
  });

  it('places an order with card payment (practice endpoint)', () => {
    cy.visit('/products');
    cy.acceptCookies();

    productPage.addFirstProductToCart();
    cy.get('.modal-content .btn-success').contains(tRegex('cart.viewCart')).click();

    cy.get('.btn.btn-default.check_out').click();
    cy.contains(tRegex('checkout.reviewOrder')).should('be.visible');
    cy.get('a.btn.btn-default.check_out').click();

    cy.fixture('payment').then((card) => {
      cy.get('input[name="name_on_card"]').type(card.nameOnCard);
      cy.get('input[name="card_number"]').type(card.number, { log: false });
      cy.get('input[name="cvc"]').type(card.cvc, { log: false });
      cy.get('input[name="expiry_month"]').type(card.expiryMonth);
      cy.get('input[name="expiry_year"]').type(card.expiryYear);
    });

    cy.get('button[data-qa="pay-button"], button[type="submit"]')
      .contains(tRegex('checkout.pay'))
      .click();

    cy.contains(tRegex('checkout.orderPlaced')).should('be.visible');
  });
});
