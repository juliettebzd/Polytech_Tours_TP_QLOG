// Chargé automatiquement avant chaque fichier de test E2E.
// Ajoutez ici vos commandes personnalisées (ex. une commande de login) :
//   import './commands'


Cypress.Commands.add('login', (email, password) => {
  cy.visit('/login')
  cy.get('input[type="email"]').type(email)
  cy.get('input[type="password"]').type(`${password}{enter}`, {log:false})
  //cy.contains('button', 'Se connecter').click()
  cy.url().should('not.include', '/login')
})


Cypress.Commands.add('navigation', () => {
  cy.contains('.card', 'Planning').click()
  cy.url().should('include', '/planning')
  cy.visit('/')
  cy.contains('.card', 'Matchs').click()
  cy.url().should('include', '/matches')
  cy.visit('/')
  cy.contains('.card', 'Classement').click()
  cy.url().should('include', '/results')
  cy.visit('/')
  cy.visit('/profile')
  cy.url().should('include', '/profile')
})