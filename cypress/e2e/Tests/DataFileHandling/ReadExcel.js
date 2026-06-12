// 🟢 STEP 1: Install required dependency
// npm install convert-excel-to-json

// 🟢 STEP 2: Add Excel reader logic in Cypress config file (cypress.config.js)
// Example inside config file:
// const excelToJson = require('convert-excel-to-json');
//
// on('task', {
//   parseExcel(filePath) {
//     const result = excelToJson({
//       sourceFile: filePath   // path of Excel file
//     });
//     return result; // send JSON back to Cypress test
//   }
// });

// 🟢 STEP 3: Prepare Excel file
// Place your Excel file inside Cypress project, usually in:

// 🟢 STEP 4: Read Excel file inside Cypress test using cy.task()
describe('Excel Test using excelToJson', () => {

  it('should read excel file and validate data', () => {

    // 🟢 STEP 5: Call custom Cypress task to read Excel file
    cy.task('parseExcel', 'cypress/fixtures/TestData.xlsx')
      .then((data) => {

        // print excel data
        cy.task('log', "Excel data -> " + JSON.stringify(data));

        // verify length of entries
        expect(data.Sheet1.length).to.eq(3)

        // verify cell value
        expect(data.Sheet1[1].A).to.eq('tony')
        expect(data.Sheet1[1].B).to.eq('stark')

        expect(data.Sheet1[2].A).to.eq('bruce')
        expect(data.Sheet1[2].B).to.eq('wayne')
      });

  });

});