/// <reference types="cypress" />
import { gerarCPFViaAPI4devs } from '../../Utils/GerarCPFViaAPI4devs';

describe('example to-do app', () => {
  
  beforeEach(() => {
    cy.viewport (1366, 768)
    cy.loginCenter('63733720067','Eagles123#','827948')

  })


  it('displays two todo items by default', () => {
    cy.acessoMenusCenter('Cadastros', 'Empresas');
    cy.get('kv-button.p-element > .kv-button').click();
    cy.get('#pn_id_542 > .p-dropdown-trigger > .p-element > .p-dropdown-trigger-icon').click();
    cy.get('.p-dropdown-items').contains('Física').click();
    cy.get('#pn_id_542 > .p-dropdown-trigger').click();
      
    gerarCPFViaAPI4devs().then((cpf) => {
    cy.get('.mask > .p-inputtext').type(cpf).blur();
      });
    });
  });

