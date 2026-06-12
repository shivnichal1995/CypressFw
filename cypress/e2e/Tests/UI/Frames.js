// ==========================================
// IFRAME HANDLING IN CYPRESS
// ==========================================

describe('Frame Handling', () => {

    it('Type text inside iframe', () => {

        cy.visit('https://the-internet.herokuapp.com/iframe')

        cy.frameLoaded('#mce_0_ifr')

        cy.iframe('#mce_0_ifr')
            .contains('p', 'Your content goes here.').should('be.visible')

    })
})