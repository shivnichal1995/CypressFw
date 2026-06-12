import { Given, When, And, Then } from '@badeball/cypress-cucumber-preprocessor'
import HomePage from '../pageObjects/HomePage'

const homepage = new HomePage();

Given('I am on commerce page', function () {
    homepage.goTo(Cypress.env('url'))
})

When('I login to the application', function () {
    this.productpage = homepage.login(
        this.user.username,
        this.user.password
    )
})

When('I add items to the cart and checkout', function () {
    this.productpage.selectProduct(this.testCaseData.product1)
    this.productpage.selectProduct(this.testCaseData.product2)
    this.cartpage = this.productpage.clickOnCheckout()
})

When('validate the total price', function () {
    this.cartpage.verifyTotal(200000)
    this.confirmationpage = this.cartpage.clickOnCheckout()
})

Then('select the country and submit and verify success message', function () {
    this.confirmationpage.enterCountryAndPurchase()
    this.confirmationpage.verifySuccessMessage()
})

When('I login to the application with {string} and {string}', function (username, password) {
    this.productpage = homepage.login(username, password)
})

When('I login to the application with username and password', function (dataTable) {
    const user = dataTable.rowsHash()
    this.productpage = homepage.login(user.firstname, user.password)
})