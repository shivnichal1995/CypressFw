describe('json test', () => {
    let userData;
    let userArray
    before(() => {
        cy.fixture('user').then((data) => {
            userData = data;
        })

        cy.fixture('JsonArray').then((data) => {
            userArray = data;
        })
    })

    it('read simple json', () => {
        cy.task('log', "username -> " + userData.username)
    })

    it('read json array', () => {
        // print first user
        cy.task('log', "first username -> " + userArray[0].username)

        // print all users in array
        userArray.forEach((user)=>{
            cy.task('log',"username -> "+user.username)
             cy.task('log',"password -> "+user.password)
        })
    })
})