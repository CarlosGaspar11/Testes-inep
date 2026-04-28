const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.gov.br/inep/pt-br',
    setupNodeEvents(on, config) {},
  },
})
