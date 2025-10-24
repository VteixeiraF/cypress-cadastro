# Testes Cypress para página de cadastro

Arquivos criados:

- `cypress.config.js` - configuração mínima do Cypress com `baseUrl: http://localhost:3000`.
- `package.json` - scripts para abrir e rodar o Cypress. Instale dependências com `npm install`.
- `cypress/e2e/cadastro.spec.js` - testes positivos e negativos para o formulário de cadastro.

Assunções e como ajustar

- Assumi que a página de cadastro está em `http://localhost:3000/register`. Se for outra rota, altere `cy.visit('/register')` no teste ou atualize `baseUrl`.
- Assumi que os inputs possuem os atributos `name="name"`, `name="email"` e `name="password"` e que usam `required` para validação HTML5. Se a sua aplicação usar outros seletores, atualize os `cy.get()` no arquivo de teste.
- O teste positivo procura um texto que contenha palavras como "sucesso", "cadastro realizado" ou "registrado" (sensível a idioma). Ajuste o `cy.contains()` se sua aplicação exibir uma mensagem diferente ou tiver um seletor específico (ex: `.alert-success`).

Como executar

1. Instale dependências:

```powershell
npm install
```

2. Abrir o Cypress (modo interativo):

```powershell
npm run cypress:open
```

3. Rodar em modo headless:

```powershell
npm run cypress:run
```

Rodando localmente a aplicação de exemplo


Para facilitar e garantir que os testes rodem sem precisar de uma aplicação externa, este repositório inclui uma página de cadastro estática e um servidor Express simples.

1. Inicie o servidor (abrirá em http://localhost:3500):

```powershell
npm start
```

2. Com o servidor rodando, execute os testes (em outro terminal):

```powershell
npx cypress run --spec "cypress/e2e/cadastro.spec.js"
```

Se quiser que eu rode os testes aqui para validar, posso iniciar o servidor e executar os testes e então trazer o resultado.

Notas finais

- Se preferir, ajuste os seletores no teste para usar `data-cy` ou `data-test` (recomendado para testes mais estáveis).
- Se quiser, eu posso adaptar os testes para outra rota/seletores específicos do seu projeto — basta me enviar os detalhes da página (HTML ou seletores).
