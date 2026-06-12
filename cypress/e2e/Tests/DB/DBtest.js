describe('DB Testing in Cypress', () => {

  it('should validate user exists in DB', () => {

    cy.task('queryDb', 'select * from Employeeinfo;')
      .then((result) => {
        cy.task('log', "query result -> "+JSON.stringify(result))

        // verify expected emp name exists in db
        const exists = result.some(emp => emp.name === 'tony') //some() → “Does ANY record match?”
        expect(exists).to.be.true;

        // verify strict match
        expect(result).to.deep.include({
          name: 'tony',
          id: 1,
          location: 'new york',
          ageInDecimal: '51.00',
          gender: null
        })

        // print user details
        const user = result.find(emp=>emp.name === 'tony')  // find() → “Give me the FIRST matching record”
        cy.task('log', "tony user details -> "+JSON.stringify(user))
      });

  });

});