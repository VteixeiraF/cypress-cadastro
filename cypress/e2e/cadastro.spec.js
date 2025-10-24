describe('Página de cadastro', () => {
  // Observação: assumi que a rota é /register. Ajuste se o seu app usar outra rota.
  beforeEach(() => {
    cy.visit('/register')
  })

  it('preenche todos os campos obrigatórios e mostra mensagem de sucesso', () => {
    cy.get('input[name="name"]').type('João Silva')
    cy.get('input[name="email"]').type(`joao${Date.now()}@exemplo.com`)
    cy.get('input[name="password"]').type('SenhaSegura123!')

    // Submete o formulário
    cy.get('form').submit()

    // Verifica se aparece uma mensagem de sucesso (busca texto que contenha "sucesso"/"cadastro"/"registrado")
    cy.contains(/sucesso|cadastro realizado|registrad/i, { timeout: 10000 }).should('be.visible')
  })

  it('não deve enviar quando campos obrigatórios estiverem vazios (teste negativo)', () => {
    // Verifica se os campos possuem o atributo required - ajuste se sua aplicação usa outra validação
    cy.get('input[name="name"]').should('have.attr', 'required')
    cy.get('input[name="email"]').should('have.attr', 'required')
    cy.get('input[name="password"]').should('have.attr', 'required')
    // Tenta submeter sem preencher usando um clique no botão (simula ação do usuário)
    cy.get('button[type="submit"]').click()

    // A mensagem de sucesso NÃO deve aparecer (seletor específico mais confiável)
    cy.get('#success').should('not.be.visible')

    // Verifica a validade HTML5 (valueMissing) — útil quando inputs usam "required"
    cy.get('input[name="name"]').then(($el) => {
      expect($el[0].validity.valueMissing).to.be.true
    })
    cy.get('input[name="email"]').then(($el) => {
      expect($el[0].validity.valueMissing).to.be.true
    })
    cy.get('input[name="password"]').then(($el) => {
      expect($el[0].validity.valueMissing).to.be.true
    })
  })
})
