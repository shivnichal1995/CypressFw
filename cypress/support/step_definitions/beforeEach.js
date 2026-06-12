beforeEach(function () {
    cy.fixture('user').then((data) => {
        this.user = data;
    })

    cy.fixture('testData1').then((data) => {
        this.testCaseData = data;
    })
})