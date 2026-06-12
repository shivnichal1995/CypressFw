// ==========================================
// WireMock Setup Steps
// ==========================================

// 1. Download WireMock standalone JAR from:
//    https://wiremock.org

// 2. Create below folder structure:
//
//    WireMockDemo/
//    │
//    ├── wiremock-standalone.jar
//    ├── mappings/
//    │   └── getBooks.json
//    └── __files/

// 3. Create mapping file:
//    mappings/getBooks.json
//
//    {
//      "request": {
//        "method": "GET",
//        "url": "/books"
//      },
//      "response": {
//        "status": 200,
//        "headers": {
//          "Content-Type": "application/json"
//        },
//        "jsonBody": [
//          {
//            "book_name": "Rest Assured",
//            "isbn": "RSU",
//            "aisle": "2301"
//          }
//        ]
//      }
//    }

// 4. Open terminal inside WireMockDemo folder

// 5. Start WireMock server:
//
//    java -jar wiremock-standalone.jar --port 8080

// 6. Verify mock API in browser:
//
//    http://localhost:8080/books
//
//    Expected response:
//    [
//      {
//        "book_name": "Rest Assured",
//        "isbn": "RSU",
//        "aisle": "2301"
//      }
//    ]

// 7. Once WireMock is running successfully,
//    execute the Cypress test below.

// ==========================================
// Cypress Test
// ==========================================

describe('WireMock API Test', () => {

    it('Get mocked books', () => {

        // Call mocked API hosted by WireMock
        cy.request({
            method: 'GET',
            url: 'http://localhost:8080/books'
        })
        .then((response) => {

            // Verify status code
            expect(response.status).to.eq(200)

            // Verify mocked response data
            expect(response.body[0].book_name)
                .to.eq('Rest Assured')

            expect(response.body[0].isbn)
                .to.eq('RSU')

            // Print response body
            cy.task(
                'log',
                JSON.stringify(response.body, null, 2)
            )

        })

    })

})