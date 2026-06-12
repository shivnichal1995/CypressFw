describe('waits examples', () => {

    // 1. Timeout at test level
    it('waits test', { timeout: 70000 }, () => {

        // Cypress automatically waits up to 4 seconds for elements by default

        cy.visit('https://rahulshettyacademy.com/loginpagePractise/')

        // 2. Timeout for a specific command
        cy.get('#signInBtn', { timout: 1000 })

        // 3. Global timeouts configured in cypress.config.js

        // UI timeouts
        // defaultCommandTimeout -> element commands
        // pageLoadTimeout -> page load operations

        // API timeouts
        // requestTimeout -> sending request
        // responseTimeout -> receiving response

        // Other timeouts
        // taskTimeout -> cy.task()
        // execTimeout -> cy.exec()

        /*
        e2e: {

            defaultCommandTimeout: 10000,
            pageLoadTimeout: 60000,

            requestTimeout: 10000,
            responseTimeout: 30000,

            taskTimeout: 120000,
            execTimeout: 60000

        }
        */

        // Get count of matching elements - Approach 1
        cy.get('a').its('length').then((count) => {
            cy.task('log', "count -> " + count)
        })

        // Get count of matching elements - Approach 2
        cy.get('a').then(($element) => {
            cy.task('log', $element.length)
        })

        // 4. Timeout with assertion
        // Verify expected number of links
        cy.get('a', { timeout: 4000 }).should('have.length', 3)

    })

})