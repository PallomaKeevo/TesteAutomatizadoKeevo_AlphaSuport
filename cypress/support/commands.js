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

Cypress.Commands.add('acessoMenus', (nomeMenu, nomeSubmenu) => {
    // acha o menu pelo texto do label e sobe até o container do menu
    cy.contains('div.menu-parent label', nomeMenu)
      .should('be.visible')
      .closest('div.menu-parent')
      .as('menu');
      // abre o submenu (hover/click no item principal)
    cy.get('@menu')
      .find('> .side-menu-item')
      .trigger('mouseenter', { force: true })
      .click({ force: true });
      // espera o submenu ficar "ativo" (pointer-events != none e opacity > 0)
    cy.get('@menu')
      .find('.menu-childs')
      .should(($el) => {
        const pe = $el.css('pointer-events');
        const op = Number($el.css('opacity'));
        expect(pe).to.not.eq('none');
        expect(op).to.be.greaterThan(0);
      });
      // clica no submenu desejado
    cy.get('@menu')
      .find('.menu-childs-content .side-menu-item')
      .contains(nomeSubmenu)
      .click({ force: true });
 });    

Cypress.Commands.add('GerarNomePessoa', (opts = {}) => {
  return cy.wrap(GerarNomePessoa(opts), { log: false });
});

Cypress.Commands.add('gerarEmailTeste', () => {
  const unique = `${Date.now()}${Math.floor(Math.random() * 100000)}`;
  return cy.wrap(`cypress.${unique}@teste.com`, { log: false });
});