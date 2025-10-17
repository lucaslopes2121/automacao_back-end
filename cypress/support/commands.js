// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************

/**
 * Comando customizado para preencher campo de texto
 * @param {string} selector - Seletor do elemento
 * @param {string} text - Texto a ser preenchido
 */
Cypress.Commands.add('fillField', (selector, text) => {
  cy.get(selector).clear().type(text);
});

/**
 * Comando customizado para verificar se elemento está visível
 * @param {string} selector - Seletor do elemento
 */
Cypress.Commands.add('shouldBeVisible', (selector) => {
  cy.get(selector).should('be.visible');
});

/**
 * Comando customizado para scroll até elemento
 * @param {string} selector - Seletor do elemento
 */
Cypress.Commands.add('scrollToElement', (selector) => {
  cy.get(selector).scrollIntoView();
});

/**
 * Comando customizado para aguardar elemento estar visível
 * @param {string} selector - Seletor do elemento
 * @param {number} timeout - Timeout em milissegundos
 */
Cypress.Commands.add('waitForElement', (selector, timeout = 10000) => {
  cy.get(selector, { timeout }).should('be.visible');
});
