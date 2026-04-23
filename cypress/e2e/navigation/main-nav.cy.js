/// <reference types="cypress" />

const { tRegex } = require('../../support/locales');

describe(`Navigation [${Cypress.env('LANGUAGE')} / ${Cypress.env('DEVICE')}]`, () => {
  beforeEach(() => {
    cy.visit('/');
    cy.acceptCookies();
  });

  it('reaches Products, Cart and Login from the header', () => {
    cy.get('a[href="/products"]').first().click();
    cy.url().should('include', '/products');

    cy.get('a[href="/view_cart"]').first().click();
    cy.url().should('include', '/view_cart');

    cy.get('a[href="/login"]').first().click();
    cy.url().should('include', '/login');
  });

  it('shows nav items labelled according to the current language pack', () => {
    cy.visit('/');

    if (Cypress.env('DEVICE') === 'mobile') {
      cy.log('Skipping label assertion on mobile (collapsed nav).');
      return;
    }

    cy.get('.shop-menu').should('match', tRegex('nav.products'));
    cy.get('.shop-menu').should('match', tRegex('nav.cart'));
  });
});
