describe('INEP - Portal do Participante ENEM', () => {
  beforeEach(() => {
    cy.on('uncaught:exception', () => false)
    cy.visit('https://enem.inep.gov.br/participante/#!/inicial')
  })

  it('Página inicial carrega com sucesso', () => {
    cy.title().should('not.be.empty')
    cy.get('body').should('be.visible')
  })

  it('Logo do INEP está visível', () => {
    cy.get('img').should('exist')
  })

  it('Botão de login está visível', () => {
    cy.contains(/entrar|login|acessar/i).should('be.visible')
  })

  it('Links da página carregam sem erro 500', () => {
    cy.get('a[href]').each(($el) => {
      const href = $el.attr('href')
      if (href && href.startsWith('https')) {
        cy.request({ url: href, failOnStatusCode: false })
          .its('status').should('be.lt', 500)
      }
    })
  })

  it('Imagens carregam corretamente', () => {
    cy.get('img').each(($img) => {
      expect($img[0].naturalWidth).to.be.greaterThan(0)
    })
  })
})
