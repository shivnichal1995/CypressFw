import ProductPage from './ProductPage'
class HomePage {

    goTo(url) {
        cy.visit(url)
    }

    login(username, password) {
        cy.get('#username').type(username)
        cy.get('#password').type(password)
        cy.get('#signInBtn').click()
        cy.contains('Shop Name').should('be.visible')
        return new ProductPage()
    }
}
export default HomePage;