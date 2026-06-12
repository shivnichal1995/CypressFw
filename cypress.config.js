const { defineConfig } = require("cypress");

const createBundler = require('@bahmutov/cypress-esbuild-preprocessor');
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor');
const { createEsbuildPlugin } = require('@badeball/cypress-cucumber-preprocessor/esbuild');

const mysql = require('mysql2');
const excelToJson = require('convert-excel-to-json');
const csv = require('csvtojson')
module.exports = defineConfig({
  projectId: 'mdfcfj',

  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'cypress/reports',
    overwrite: false,
    html: false,
    json: true
  },

  e2e: {
    experimentalStudio: true,

    specPattern: [
      "cypress/e2e/**/*.js",
      "cypress/e2e/**/*.feature"
    ],

    supportFile: "cypress/support/e2e.js",

    retries: {
      runMode: 0,
      openMode: 0
    },

    video: false,

    defaultCommandTimeout: 10000,
    pageLoadTimeout: 10000,

    env: {
      url: 'https://rahulshettyacademy.com/loginpagePractise/',

      db: {
        host: "localhost",
        user: "root",
        password: "Arithmetic23#",
        database: "qadbt"
      },

      "cypress-cucumber-preprocessor": {
        stepDefinitions: "cypress/e2e/stepDefinitions/**/*.js"
      }
    },

    async setupNodeEvents(on, config) {

      // ✅ CUCUMBER PLUGIN
      await addCucumberPreprocessorPlugin(on, config);
      on('task', {

        readCsv(filePath) {

          return csv().fromFile(filePath)

        }

      })
      // ✅ ESBUILD + SOURCE MAP FIX (CORRECT WAY)
      on(
        "file:preprocessor",
        createBundler({
          plugins: [
            createEsbuildPlugin(config, {
              sourcemap: true   // ✅ THIS is the correct fix
            })
          ]
        })
      );

      // ✅ TASKS
      on('task', {

        parseExcel(filePath) {
          const result = excelToJson({
            sourceFile: filePath
          });
          return result;
        },

        queryDb(query) {
          const dbConfig = config.env.db;

          const connection = mysql.createConnection({
            host: dbConfig.host,
            user: dbConfig.user,
            password: dbConfig.password,
            database: dbConfig.database
          });

          return new Promise((resolve, reject) => {
            connection.query(query, (err, results) => {
              if (err) {
                console.error("DB Error:", err);
                return reject(err);
              }

              connection.end();
              return resolve(results);
            });
          });
        },

        log(message) {
          console.log(message);
          return null;
        }
      });

      return config;
    },
  },
});