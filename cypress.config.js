const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
  baseUrl: 'http://localhost:3500',
    specPattern: 'cypress/e2e/**/*.spec.{js,ts}',
    supportFile: false,
  },
})
