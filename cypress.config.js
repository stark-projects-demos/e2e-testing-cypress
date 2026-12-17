const { defineConfig } = require("cypress");
require("dotenv").config({ quiet: true });

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
  env: {
    starkProjectToken: process.env.STARK_PROJECT_TOKEN,
    ...(process.env.STARK_REPORT_URL && {
      STARK_REPORT_URL: process.env.STARK_REPORT_URL,
    }),
  },
});
