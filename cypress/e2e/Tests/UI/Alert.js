// ==========================================
// ALERT HANDLING IN CYPRESS
// ==========================================

describe('Alert Handling', () => {

    it('Handle JavaScript Alert', () => {

        // Open application
        cy.visit('https://the-internet.herokuapp.com/javascript_alerts')

        // Listen for alert popup
        cy.on('window:alert', (alertText) => {

            // Verify alert text
            expect(alertText).to.equal('I am a JS Alert')
        })

        // Click button that opens alert
        cy.contains('Click for JS Alert').click()

        // Verify result after alert is accepted
        cy.get('#result')
            .should('have.text', 'You successfully clicked an alert')
    })

    it('Handle JavaScript Confirm - OK', () => {

        cy.visit('https://the-internet.herokuapp.com/javascript_alerts')

        // Return true = Click OK
        cy.on('window:confirm', (confirmText) => {

            expect(confirmText).to.equal('I am a JS Confirm')

            return true
        })

        cy.contains('Click for JS Confirm').click()

        cy.get('#result')
            .should('contain', 'You clicked: Ok')
    })

    it('Handle JavaScript Confirm - Cancel', () => {

        cy.visit('https://the-internet.herokuapp.com/javascript_alerts')

        // Return false = Click Cancel
        cy.on('window:confirm', () => {

            return false
        })

        cy.contains('Click for JS Confirm').click()

        cy.get('#result')
            .should('contain', 'You clicked: Cancel')
    })

    it('Handle Prompt Alert', () => {

        cy.visit('https://the-internet.herokuapp.com/javascript_alerts')

        // Stub the browser prompt
        cy.window().then((win) => {

            // When prompt appears, enter "Shiv"
            cy.stub(win, 'prompt').returns('Shiv')
        })

        cy.contains('Click for JS Prompt').click()

        cy.get('#result')
            .should('contain', 'You entered: Shiv')
    })
})