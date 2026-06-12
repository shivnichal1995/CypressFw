describe('screenshot test', () => {
    it('screenshot test', () => {
        cy.visit('https://rahulshettyacademy.com/loginpagePractise/')
        // be default cy saves screenshots at screenshots/LoginPage.png
        cy.screenshot('LoginPage')
        // specific element
        cy.get('#signInBtn').screenshot('SignInButton')
        // full page
        cy.screenshot('FullPage', { capture: 'fullPage' })
        // screenshot of current viewport
        cy.screenshot('CurrentViewport',{capture:'viewport'})
    })
})