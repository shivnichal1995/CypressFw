describe('Cypress Assertions Examples', () => {

    it('should assertions demo', () => {

        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')

        // Visibility
        cy.get('#checkBoxOption1').should('be.visible')

        // Existence
        cy.get('#checkBoxOption1').should('exist')

        // Text Validation
        cy.get('h1').should('contain', 'Practice Page')
        cy.get('h1').should('include.text', 'Practice')
        cy.get('h1').should('have.text', 'Practice Page')

        // Value Validation
        cy.get('#name').type('John')
        cy.get('#name').should('have.value', 'John')

        // Length
        cy.get('input[type="checkbox"]').should('have.length', 3)

        // Class Validation
        cy.get('#opentab').should('have.class', 'btn-style')
        cy.get('#opentab').should('not.have.class', 'disabled')

        // Attribute Validation
        cy.get('#name').should('have.attr', 'placeholder', 'Enter Your Name')

        // URL Validation
        cy.url().should('include', 'AutomationPractice')

        // Title Validation
        cy.title().should('eq', 'Practice Page')

        // Checkbox / Radio
        cy.get('#checkBoxOption1').check()
        cy.get('#checkBoxOption1').should('be.checked')
        cy.get('input[value="radio1"]').check()
        cy.get('input[value="radio1"]').should('be.checked')

        // Enabled / Disabled
        cy.get('#name').should('be.enabled')

        cy.get('#disable-button').click()
        cy.get('#enabled-example-input').should('be.disabled')

        cy.get('#enable-button').click()
        cy.get('#enabled-example-input').should('be.enabled')

        // Selected Option
        cy.get('#dropdown-class-example').select('Option1')
        cy.get('#dropdown-class-example').should('have.value', 'option1')

        // Empty / Not Empty
        cy.get('#displayed-text').should('not.be.empty')

        // Focus
        cy.get('#name').focus()
        cy.get('#name').should('have.focus')

        // CSS Validation
        cy.get('#opentab').should('have.css', 'display')
        cy.get('#opentab').should('have.css', 'cursor', 'pointer')

        // Exact Equality
        cy.wrap(10).should('eq', 10)

        // Greater Than / Less Than
        cy.wrap(10).should('be.gt', 5)
        cy.wrap(10).should('be.lt', 20)

        // Null Validation
        cy.wrap(null).should('be.null')

        // Boolean Validation
        cy.wrap(true).should('be.true')
        cy.wrap(false).should('be.false')

        // Custom Callback Assertion
        cy.get('h1').should(($heading) => {
            expect($heading.text()).to.contain('Practice')
        })

    })

})