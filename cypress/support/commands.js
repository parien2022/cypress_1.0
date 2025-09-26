// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
Cypress.Commands.add('login', (userName, password) => {
    cy.contains('nav, header button', /^sign in$/i, { timeout: 10000 })
    .then($btn => {
      if ($btn.length) cy.wrap($btn).click({ force: true })
    })
    //cy.get('#signInButtonText').click()
    cy.get('#username-input').type(userName)
    cy.get('#button-primary').click()
    cy.get('#password-input').type(password)
})



Cypress.Commands.add('acceptCookiesIfPresent', () => {
  const sel = '#truste-consent-button, .truste-button1, button#truste-consent-button'

  cy.get('body', { timeout: 10000 }).then($body => {
    if ($body.find(sel).length) {
      cy.get('#truste-consent-button', { timeout: 10000 }).first().click({ force: true })
    }
  })

  // Fallback: por texto (por si cambian el id / idioma)
  cy.contains('button, [role="button"]', /aceptar|accept/i, { timeout: 10000 })
    .then($btn => {
      if ($btn.length) cy.wrap($btn).click({ force: true })
    })
})
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })