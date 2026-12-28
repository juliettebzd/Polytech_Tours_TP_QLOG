/// <reference types="cypress" />

/**
 * Test d'exemple — point de départ pour vos tests End-to-End.
 *
 * Pré-requis : le backend (http://localhost:8000) et le frontend
 * (http://localhost:5173) doivent tourner. Lancez :
 *   npx cypress open   # mode interactif
 *   npx cypress run    # mode headless (CI)
 *
 * À vous d'écrire les parcours visiteur / joueur / administrateur, et les
 * tests qui prouvent les anomalies détectées en recette.
 */

describe('Authentification', () => {
  beforeEach(()=> {
    cy.fixture('utilisateurs').as('user')
  })

  it("connexion de l'admin", function () {
    cy.login(this.user.admin.email, this.user.admin.password)
  })

  it("connexion du joueur", function () {
    cy.login(this.user.joueur.email, this.user.joueur.password)
  })

  it("mauvais email", function () {
    cy.visit('/login')
    cy.get('input[type="email"]').type('test@padel.com')
    cy.get('input[type="password"]').type(`${'Admin@2025!'}{enter}`, {log:false})
    //cy.contains('button', 'Se connecter').click()
    //cy.url().should('not.include', '/login')
  })

  it("mauvais mot de passe", function () {
    cy.visit('/login')
    cy.get('input[type="email"]').type('admin@padel.com')
    cy.get('input[type="password"]').type(`${'test@2025!'}{enter}`, {log:false})
  })

  it("aucun champ rempli", function () {
    cy.visit('/login')
    cy.contains('button', 'Se connecter').click()
  })

})


describe('Navigation par rôle', () => {
  beforeEach(()=> {
    cy.fixture('utilisateurs').as('user')
  })

  it("navigation du joueur", function () {
    cy.login(this.user.joueur.email, this.user.joueur.password)
    cy.navigation()
  })

  it("navigation du visiteur", function () {
    cy.visit('/')
    cy.contains('.card', 'Planning').click()
    cy.url().should('not.include', '/planning')
    cy.contains('.card', 'Matchs').click()
    cy.url().should('not.include', '/matches')
    cy.contains('.card', 'Classement').click()
    cy.url().should('not.include', '/results')
  })

  it("navigation de l'admin ", function () {
    cy.login(this.user.admin.email, this.user.admin.password)
    cy.navigation()
    cy.get('[data-cy="nav-admin"]').click()
    cy.url().should('include', '/admin')
  })

})


describe("Création d'une entité", () => {
  beforeEach(()=> {
    cy.fixture('utilisateurs').as('user')
  })

  it("création d'un joueur", function () {
    cy.login(this.user.admin.email, this.user.admin.password)
    cy.fixture('utilisateurs').then(({ nouveauJoueur }) => {
    cy.get('[data-cy="nav-admin"]').click()
    cy.get('[data-cy="p-first"]').type(nouveauJoueur.first_name)
    cy.get('[data-cy="p-last"]').type(nouveauJoueur.last_name)
    cy.get('[data-cy="p-company"]').type(nouveauJoueur.company)
    cy.get('[data-cy="p-license"]').type(nouveauJoueur.license_number)
    cy.get('[data-cy="p-email"]').type(nouveauJoueur.email)
    cy.get('[data-cy="p-submit"]').click()
    })
    cy.url().should('include', '/admin')
  })

})
