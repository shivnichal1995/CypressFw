describe('DOM Traversal Methods Examples', () => {

    it('demonstrates traversal methods', () => {

        cy.visit('https://rahulshettyacademy.com/AutomationPractice/')

        // .find() - find child elements
        cy.get('#radio-btn-example')
            .find('input')
            .should('have.length', 3)

        // .eq() - get element by index
        cy.get('input[type="radio"]')
            .eq(1)
            .check()

        // .first() - first matching element
        cy.get('input[type="radio"]')
            .first()
            .check()

        // .last() - last matching element
        cy.get('input[type="radio"]')
            .last()
            .check()

        // .parent() - get immediate parent
        cy.contains('Radio Button Example')
            .parent()

        // .children() - get direct children
        cy.get('#radio-btn-example')
            .children()

        // .next() - next sibling
        cy.get('#checkBoxOption1')
            .next()
            .should('contain', 'Option1')

        // .prev() - previous sibling
        cy.get('#checkBoxOption2')
            .prev()
            .should('have.attr', 'id', 'checkBoxOption1')

        // .closest() - nearest matching ancestor
        cy.get('#checkBoxOption1')
            .closest('fieldset')

        // .filter() - keep matching elements only
        cy.get('input[type="radio"]')
            .filter('[value="radio2"]')
            .check()

        // .not() - exclude matching elements
        cy.get('input[type="radio"]')
            .not('[value="radio2"]')
            .should('have.length', 2)

        // .within() - scope all commands inside an element
        cy.get('#radio-btn-example')
            .within(() => {

                cy.get('input[value="radio1"]')
                    .check()

                cy.get('input[value="radio2"]')
                    .should('exist')

            })

    })

})