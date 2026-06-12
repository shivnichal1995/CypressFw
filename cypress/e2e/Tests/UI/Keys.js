describe('Keyboard Actions in Cypress', () => {

  it('Type text in input field', () => {

    cy.visit('https://example.cypress.io/commands/actions');

    cy.get('.action-email')
      .type('tony@stark.com');

  });


  it('Press Enter key', () => {

    cy.visit('https://example.cypress.io/commands/actions');

    cy.get('.action-email')
      .type('cypress automation{enter}');

  });


  it('Keyboard shortcuts (Select All + Delete)', () => {

    cy.visit('https://example.cypress.io/commands/actions');

    cy.get('.action-email')
      .type('hello world')
      .type('{selectall}')
      .type('{backspace}');

  });


  it('Typing with delay (slow typing simulation)', () => {

    cy.visit('https://example.cypress.io/commands/actions');

    cy.get('.action-email')
      .type('slow typing test', { delay: 200 });

  });

  // 🟢 NEW SCENARIOS BELOW 👇


  it('Clear input using keyboard (Ctrl + A + Backspace)', () => {

    cy.visit('https://example.cypress.io/commands/actions');

    cy.get('.action-email')
      .type('delete this text')
      .type('{ctrl+a}')
      .type('{backspace}');

  });


  it('Use Tab key to move focus', () => {

    cy.visit('https://example.cypress.io/commands/actions');

    cy.get('.action-email')
      .type('tony@stark.com{tab}');

    // next field should get focus automatically
    cy.focused().should('exist');

  });


  it('Press Escape key to close dropdown/modal', () => {

    cy.visit('https://example.cypress.io/commands/actions');

    cy.get('.action-email')
      .type('some text{esc}');

  });


  it('Type password securely (real-world scenario)', () => {

    cy.visit('https://example.cypress.io/commands/actions');

    cy.get('.action-password')
      .type('MySecretPassword123', { log: false });

    cy.get('.action-password')
      .should('have.value', 'MySecretPassword123');

  });


  it('Copy paste simulation (Ctrl + C / Ctrl + V)', () => {

    cy.visit('https://example.cypress.io/commands/actions');

    cy.get('.action-email')
      .type('cypress input text')
      .type('{selectall}')
      .type('{ctrl+c}');

    cy.get('.action-email')
      .type('{ctrl+v}');

  });


  it('Press multiple keys sequence (typing + shortcuts)', () => {

    cy.visit('https://example.cypress.io/commands/actions');

    cy.get('.action-email')
      .type('automation test')
      .type('{leftarrow}{leftarrow}')
      .type('{backspace}')
      .type('X');

  });

});