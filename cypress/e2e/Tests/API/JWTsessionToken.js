describe('Login using API token', () => {

    it('Open home page without UI login', () => {

        // Get auth token from API
        cy.request({
            method: 'POST',
            url: 'https://yourapp.com/api/login',
            body: {
                username: 'admin',
                password: 'admin123'
            }
        }).then((response) => {

            const token = response.body.token

            // Open application and inject token before page loads
            cy.visit('https://yourapp.com/home', {
                onBeforeLoad(win) {
                    win.localStorage.setItem('token', token)
                }
            })

            // Verify successful login
            cy.url().should('include', '/home')

        })

    })

})
/*
onBeforeLoad(win) is a Cypress callback that runs before the web page finishes loading.
It gives you access to the browser's window object (win) so you can set things like localStorage, 
sessionStorage, or mock browser APIs before the application code executes.
*/

/*
JWT (JSON Web Token) is a self-contained token that stores user information and permissions inside the token itself, digitally signed by the server to verify authenticity.
Session Token is simply a unique identifier; the actual user session data is stored on the server, and the token is used to look up that session.

In one line:
JWT = data stored in token, while Session Token = data stored on server, token is just a reference ID.

* local storage vs session storage ?
Local Storage stores data permanently in the browser and remains available even after closing and reopening the browser until explicitly cleared.
Session Storage stores data only for the current browser tab/session and is automatically cleared when the tab or browser is closed.
*/