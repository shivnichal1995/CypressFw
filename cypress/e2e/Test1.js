import HomePage from '../support/pageObjects/HomePage'

describe('e2e test', function () {

    let homepage
    let user
    let testCaseData

    before(() => {

        homepage = new HomePage()

        cy.fixture('user').then((data) => {
            user = data
        })

        cy.fixture('testData1').then((data) => {
            testCaseData = data
        })
    })

    it('submit order', function () {

        homepage.goTo(Cypress.env('url'))

        const productpage = homepage.login(
            user.username,
            user.password
        )

        productpage.selectProduct(testCaseData.product1)
        productpage.selectProduct(testCaseData.product2)

        const cartpage = productpage.clickOnCheckout()
        cartpage.verifyTotal(200000)

        const confirmationpage = cartpage.clickOnCheckout()
        confirmationpage.enterCountryAndPurchase()
        confirmationpage.verifySuccessMessage()
    })
})

// run test -> npx cypress run --headed --browser electron --spec "cypress/e2e/examples/TestFw.js"

// for reporting
// 1 install mochaawesome -> npm install --save-dev mochawesome mochawesome-merge mochawesome-report-generator
// 2 update config file
// 3 run cypress tests
// 4 merge reports -> npx mochawesome-merge "cypress/reports/*.json" -o report.json
// 5 generate html report -> npx marge report.json -f report -o cypress/reports/html