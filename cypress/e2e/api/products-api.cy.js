/// <reference types="cypress" />

describe('API validation — products list', () => {
  it('GET /api/productsList returns 200 and a well-shaped payload', () => {
    cy.request('GET', '/api/productsList').then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.have.property('responseCode', 200);
      expect(res.body).to.have.property('products');
      expect(res.body.products).to.be.an('array').and.not.be.empty;
      expect(res.body.products[0]).to.include.keys('id', 'name', 'price');
    });
  });

  it('POST /api/productsList is rejected (method not allowed)', () => {
    cy.request({
      method: 'POST',
      url: '/api/productsList',
      failOnStatusCode: false,
    }).then((res) => {
      expect(res.status).to.eq(405);
    });
  });

  it('POST /api/searchProduct returns results for a localized term', () => {
    const [term] = Cypress.env('texts').search.terms;
    cy.request({
      method: 'POST',
      url: '/api/searchProduct',
      form: true,
      body: { search_product: term },
    }).then((res) => {
      expect(res.status).to.eq(200);
      const body = typeof res.body === 'string' ? JSON.parse(res.body) : res.body;
      expect(body).to.have.property('responseCode', 200);
      expect(body).to.have.property('products');
      expect(body.products).to.be.an('array');
    });
  });
});
