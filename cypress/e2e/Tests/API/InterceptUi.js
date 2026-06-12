describe('mock api test', () => {

    it('intercept test1', () => {

        // Intercept the API request and return a mocked response
        cy.intercept({
            method: 'GET',
            url: 'https://rahulshettyacademy.com/Library/GetBook.php?AuthorName=shetty'
        },
            {
                statusCode: 200,
                body: [
                    {
                        "book_name": "Rest Assured",
                        "isbn": "RSU",
                        "aisle": "2301"
                    }
                ]
            }).as('bookingretrivals')

        // Open the application
        cy.visit('https://rahulshettyacademy.com/angularAppdemo/')

        // Trigger the API call
        cy.get('button[class="btn btn-primary"]').click()

        // Wait for the intercepted API request to complete
        cy.wait('@bookingretrivals')

        // Pause execution for observation/debugging
        cy.wait(5000)

    })

})