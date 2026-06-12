class ConfirmationPage {
    enterCountryAndPurchase() {
        cy.get('#country').type('India')
        cy.get('.suggestions ul li a').click()
        cy.get('.btn-success').click()
    }

    verifySuccessMessage() {
        cy.contains('Thank you! Your order will be delivered in next few weeks', { timeout: 10000 })
            .should('be.visible')
    }
}
export default ConfirmationPage;