import ConfirmationPage from './ConfirmationPage'
class CartPage{
    clickOnCheckout(){
        cy.contains('button', 'Checkout').click()
        return new ConfirmationPage();
    }
    verifyTotal(total){
        let sum = 0

        cy.get('tr td:nth-child(4) strong')
            .each(($el) => {
                const amount = Number($el.text().split(' ')[1].trim())
                sum = sum + amount
            })
            .then(() => {
                cy.log(`sum is: ${sum}`)
                expect(sum).to.be.lessThan(total)
            })
    }
}
export default CartPage;