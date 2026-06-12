describe('Mouse Actions in Cypress', () => {

  it('Single click', () => {

    cy.visit('https://example.cypress.io/commands/actions');

    cy.get('.action-btn')
      .click();

  });


  it('Right click', () => {

    cy.visit('https://example.cypress.io/commands/actions');

    cy.get('.rightclick-action-div')
      .rightclick();

  });


  it('Double click', () => {

    cy.visit('https://example.cypress.io/commands/actions');

    cy.get('.action-div')
      .dblclick();

  });


  it('Mouse hover using trigger', () => {

    cy.visit('https://example.cypress.io/commands/actions');

    cy.get('.dropdown-toggle')
      .trigger('mouseover');

  });

});