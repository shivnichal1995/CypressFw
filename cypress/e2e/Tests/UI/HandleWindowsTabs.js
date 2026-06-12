describe('handle multiple wondows', () => {
    it('handle single window tab', () => {
        cy.visit('https://the-internet.herokuapp.com/windows')
        cy.title().then((title) => {
            cy.task('log', 'main window title -> ' + title)
        })

        cy.get('a[href="/windows/new"]').invoke('attr', 'href').then((url) => {
            cy.visit('https://the-internet.herokuapp.com' + url)
            cy.title().then((title) => {
                cy.task('log', 'tab title -> ' + title)
            })
        })

        cy.wait(5000)
    })
    /*
    Question?
    A button click opens 5 browser windows. 
    My target element is present in only one of those windows. 
    How can I identify which window contains the element and switch to it?
    
    Answer ->
    This scenario is not possible natively because Cypress supports only a single browser tab/window. 
    You would need to intercept the URLs and visit them manually, 
    but you cannot switch among 5 real browser windows like Selenium can. 
    That's one of the major limitations often discussed in Cypress interviews.
    */
})