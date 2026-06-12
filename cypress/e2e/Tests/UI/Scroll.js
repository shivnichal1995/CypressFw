describe('Scroll Actions in Cypress', () => {

  it('Scroll to element using scrollIntoView', () => {

    cy.visit('https://example.cypress.io/commands/actions');

    cy.get('.action-footer')
      .scrollIntoView()
      .should('be.visible');

  });


  it('Scroll by coordinates', () => {

    cy.visit('https://example.cypress.io/commands/actions');

    cy.scrollTo(0, 800);

  });


  it('Scroll to top and bottom', () => {

    cy.visit('https://example.cypress.io/commands/actions');

    cy.scrollTo('bottom');

    cy.wait(1000);

    cy.scrollTo('top');

  });

});