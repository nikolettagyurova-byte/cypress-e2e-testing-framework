/**
 * Product listing / search interactions (Automation Exercise).
 */
class ProductPage {
  visit() {
    cy.visit('/products');
  }

  searchInput() {
    return cy.get('#search_product');
  }

  searchSubmit() {
    return cy.get('#submit_search');
  }

  /** First visible "Add to cart" on the listing (random-ish selection: pick index from fixture optional). */
  addFirstProductToCart() {
    cy.get('.productinfo').first().scrollIntoView();
    cy.get('.productinfo .btn.btn-default.add-to-cart')
      .filter(':visible')
      .first()
      .click();
  }

  /** Pick Nth visible add-to-cart (0-based) for light variation without over-engineering. */
  addProductToCartByIndex(index = 0) {
    cy.get('.productinfo .btn.btn-default.add-to-cart').filter(':visible').eq(index).scrollIntoView();
    cy.get('.productinfo .btn.btn-default.add-to-cart').filter(':visible').eq(index).click();
  }

  viewCart() {
    cy.get('a[href="/view_cart"]').first().click();
  }
}

module.exports = { ProductPage };
