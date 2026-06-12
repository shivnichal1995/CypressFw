import CartPage from './CartPage'
class ProductPage {
    selectProduct(productName) {
        cy.get('app-card')
            .filter(`:contains("${productName}")`)
            .find('button')
            .click()
    }

    clickOnCheckout() {
        cy.contains('Checkout').click()
        return new CartPage();
    }
}
export default ProductPage;