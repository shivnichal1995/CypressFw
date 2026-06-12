describe('restful booker test', () => {

    let token;

    before(() => {

        // Step 1: Authenticate and retrieve access token
        // This token will be used for authorized API operations
        cy.request({
            method: 'POST',
            url: 'https://restful-booker.herokuapp.com/auth',
            body: {
                "username": "admin",
                "password": "password123"
            }
        }).then((response) => {

            // Verify authentication is successful
            expect(response.status).to.eq(200)

            // Extract token from response and store it for later use
            token = response.body.token

            // Print token in terminal logs
            cy.task('log', "token -> " + token)

        })
    })

    it('create booking', () => {

        // Step 2: Create a new booking using booking details
        cy.request({
            method: 'POST',
            url: 'https://restful-booker.herokuapp.com/booking',
            headers: {
                Cookie: `token=${token}`,
                ContentType: 'application/json'
            },
            body: {
                firstname: "John",
                lastname: "Doe",
                totalprice: 100,
                depositpaid: true,
                bookingdates: {
                    checkin: "2026-06-10",
                    checkout: "2026-06-15"
                },
                additionalneeds: "Breakfast"
            }
        }).then((response) => {

            // Step 3: Validate response status and log response details
            expect(response.status).to.eq(200)

            // Extract booking ID from response
            const bookingid = response.body.bookingid

            // Print complete response body for debugging purposes
            cy.task('log', "pretty response body -> " + JSON.stringify(response.body))

            // Print generated booking ID
            cy.task('log', "Booking id -> " + bookingid)

            // Step 4: Validate response schema

            // Approach 1:
            // Verify all expected keys are present in the response

            expect(response.body).to.have.all.keys(
                'bookingid',
                'booking'
            )

            expect(response.body.booking).to.have.all.keys(
                'firstname',
                'lastname',
                'totalprice',
                'depositpaid',
                'bookingdates',
                'additionalneeds'
            )

            expect(response.body.booking.bookingdates).to.have.all.keys(
                'checkin',
                'checkout'
            )

            // Verify data types of all important fields

            expect(response.body.bookingid).to.be.a('number')
            expect(response.body.booking.firstname).to.be.a('string')
            expect(response.body.booking.lastname).to.be.a('string')
            expect(response.body.booking.totalprice).to.be.a('number')
            expect(response.body.booking.depositpaid).to.be.a('boolean')
            expect(response.body.booking.bookingdates.checkin).to.be.a('string')
            expect(response.body.booking.bookingdates.checkout).to.be.a('string')

            // Approach 2:
            // Validate response schema using an external JSON schema file and AJV library

            // Prerequisite:
            // 1. Create bookingschema.js containing schema definition
            // 2. Install AJV using:
            //    npm install ajv --save-dev

            const Ajv = require('ajv')
            const bookingschema = require('../../e2e/Tests/bookingschema')

            const ajv = new Ajv();

            const valid = ajv.validate(
                bookingschema,
                response.body
            )

            // Verify response matches the schema definition
            expect(valid).to.be.true

        })

    })
})