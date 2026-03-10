/// <reference types="cypress" />

describe('Acesso ao Alpha CRM', () => {
  beforeEach(() => {
    cy.viewport(1366, 768);
    cy.loginCenter('11898147655', 'Danubio@01', '827948');
  });

  it('deve acessar Alpha CRM > Marvel', () => {
    cy.acessoProduto('Alpha CRM', 'Marvel');
    cy.acessoMenus('Pessoas','Clientes & Prospects');
    });
  });
