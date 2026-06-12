describe('wrap examples', () => {

    /*
    cy.wrap() converts a normal JavaScript value/object into a Cypress object
    so that you can use Cypress commands and assertions on it.
    */
    it('wrap examples', { timeout: 70000 }, () => {


        // Number
        cy.wrap(10)
            .should('eq', 10)

        // String
        cy.wrap('Hello')
            .should('contain', 'Hell')

        // Object
        const user = {
            name: 'Tony',
            age: 35
        }

        cy.wrap(user)
            .its('name')
            .should('eq', 'Tony')

        cy.wrap(user)
            .its('age')
            .should('eq', 35)

        // Array
        const fruits = ['Apple', 'Mango', 'Orange']

        cy.wrap(fruits)
            .should('have.length', 3)

        cy.wrap(fruits)
            .its(0)
            .should('eq', 'Apple')

        // Wrapping a jQuery element from then()
        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')

        cy.get('h1').then(($heading) => {

            cy.wrap($heading)
                .should('contain.text', 'Practice')

        })

        // Wrapping first element from a collection
        cy.get('a').then(($links) => {

            const firstLink = $links.eq(0)

            cy.wrap(firstLink)
                .should('be.visible')

        })

        // Wrapping a boolean
        cy.wrap(true)
            .should('be.true')

        // Wrapping null
        cy.wrap(null)
            .should('be.null')

    })

})