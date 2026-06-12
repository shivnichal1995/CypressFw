describe('CSV Validation Examples', () => {

    it('validate csv data using different assertions', () => {

        cy.task('readCsv', 'cypress/fixtures/CsvData.csv')
            .then((data) => {

                cy.task('log', 'CSV data -> ' + JSON.stringify(data))

                // Array validations
                expect(data).to.be.an('array')
                expect(data.length).to.eq(3)
                expect(data).to.have.length(3)
                expect(data.length).to.be.gt(0)
                expect(data.length).to.be.lt(10)

                // First row validations
                expect(data[0].username).to.eq('tony')
                expect(data[0].password).to.eq('123')

                // Other rows
                expect(data[1].username).to.eq('bruce')
                expect(data[2].username).to.eq('peter')

                // Property existence
                expect(data[0]).to.have.property('username')
                expect(data[0]).to.have.property('password')

                // Property with value
                expect(data[0]).to.have.property('username', 'tony')

                // Data type validation
                expect(data[0].username).to.be.a('string')
                expect(data[0].password).to.be.a('string')

                // Complete object validation
                expect(data[0]).to.deep.eq({
                    username: 'tony',
                    password: '123'
                })

                // Contains validation
                const usernames = data.map(x => x.username)

                expect(usernames).to.include('tony')
                expect(usernames).to.include('bruce')
                expect(usernames).to.include('peter')

                // Validate every row
                data.forEach((row) => {

                    expect(row).to.have.property('username')
                    expect(row).to.have.property('password')

                    expect(row.username).to.not.be.empty
                    expect(row.password).to.not.be.empty

                    expect(row.username).to.not.be.null
                    expect(row.password).to.not.be.null

                })

                // Print all rows
                data.forEach((row, index) => {

                    cy.task(
                        'log',
                        `Row ${index + 1} -> ${row.username} | ${row.password}`
                    )

                })

            })

    })

})