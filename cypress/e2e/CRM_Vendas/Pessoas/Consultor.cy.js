/// <reference types="cypress" />

const { gerarCPFViaAPI4devs } = require('c:/Teste Automatizado/cypress/Utils/GerarCPFViaAPI4devs');


describe('Acesso ao Alpha CRM', () => {
  beforeEach(() => {
    cy.viewport(1366, 768);
    cy.loginCenter('11898147655', 'Danubio@01', '827948');
  });

  it('deve cadastrar colaborador com canal de contato e salvar', () => {
    cy.acessoProduto('Alpha CRM', 'Marvel');
    cy.acessoMenus('Pessoas', 'Colaboradores');

    // Abre modal do colaborador (botão com ícone add)
    cy.contains('span.material-symbols-outlined', 'add')
      .closest('button')
      .click({ force: true });

    // Garante modal Colaborador
    cy.contains('.p-dialog-title', 'Colaborador', { timeout: 20000 })
      .closest('.p-dialog')
      .should('be.visible')
      .as('dlgColab');

    gerarCPFViaAPI4devs().then((cpf) => {
      // Preenche CPF e Nome + abre dropdown Função CRM
      cy.get('@dlgColab').within(() => {
        cy.contains('label', /^CPF/i)
          .closest('kv-input-mask')
          .find('input')
          .should('be.visible')
          .clear()
          .type(cpf)
          .blur();

        // CORREÇÃO 1: Pausa de 1 segundo para garantir que o sistema não vai "piscar" e limpar o campo Nome devido à busca/máscara do CPF
        cy.wait(10000);

        // NÃO LIMPA: só preenche se estiver vazio
        cy.contains('label', /Nome/i)
          .closest('kv-input-text')
          .find('input')
          .should('be.visible')
          .then(($input) => {
            const atual = ($input.val() || '').toString().trim();
            if (!atual) {
              cy.wrap($input).type(`Teste Cypress ${Date.now()}`).blur();
            }
          });

        cy.contains('label', /Função CRM/i)
          .closest('kv-dropdown')
          .find('.p-dropdown-trigger')
          .click({ force: true });
      });

      // Seleciona Função CRM no overlay (fora do dialog)
      cy.get('body')
        .find('.p-dropdown-panel:visible, .p-dropdown-items')
        .contains('li, .p-dropdown-item, .p-dropdown-items li', 'Agente de Vendas')
        .click({ force: true });

      // Abre accordion e clica em "Adicionar contato"
      cy.get('@dlgColab').within(() => {
        cy.contains('.p-accordion-header-text', 'Canais de Contato')
          .should('be.visible')
          .click({ force: true });

        cy.contains('button', 'Adicionar contato')
          .should('be.visible')
          .click({ force: true });
      });

      // Modal Canal de Contato
      cy.contains('.p-dialog-title', 'Canal de Contato', { timeout: 20000 })
        .closest('.p-dialog')
        .should('be.visible')
        .as('dlgContato');

      // Abre dropdown Tipo contato dentro do modal
      cy.get('@dlgContato').within(() => {
        cy.contains('label', /Tipo contato/i)
          .closest('span')
          .parents('kv-dropdown')
          .find('.p-dropdown-trigger')
          .click({ force: true });
      });

      // Seleciona "E-mail" no overlay (fora do modal)
      cy.get('@dlgContato').within(() => {
        cy.contains('label', /Tipo contato/i)
          .closest('span')
          .parents('kv-dropdown')
          .find('.p-dropdown')              // clique no container do dropdown
          .should('be.visible')
          .click({ force: true });
      
        // 2) Garante que abriu (aria-expanded = true)
        cy.contains('label', /Tipo contato/i)
          .closest('span')
          .parents('kv-dropdown')
          .find('[role="combobox"]')
          .should('have.attr', 'aria-expanded', 'true');
      });
      
      // 3) Selecionar a opção no overlay (fora do dialog)
      cy.get('body')
        .find('[role="listbox"]', { timeout: 20000 })
        .should('be.visible')
        .within(() => {
          cy.contains('[role="option"], li', /E-?mail/i).click({ force: true });
        });

      // Preenche Descrição, marca Contato principal e salva contato
      cy.gerarEmailTeste().then((email) => {
        cy.get('@dlgContato').within(() => {
          cy.contains('label', /Descrição/i)
            .closest('kv-input-text')
            .find('input')
            .clear()
            .type(email, { force: true })
            .blur();
  
        // Marca "Contato principal" se ainda não estiver marcado
        cy.contains('label', /Contato principal/i)
          .closest('kv-switch')
          .find('.p-inputswitch')
          .then(($sw) => {
            if (!$sw.hasClass('p-inputswitch-checked')) {
              cy.wrap($sw).find('.p-inputswitch-slider').click({ force: true });
            }
          });

        cy.contains('label', /Contato principal/i)
          .closest('kv-switch')
          .find('.p-inputswitch')
          .should('have.class', 'p-inputswitch-checked');

        // Clica em Salvar (Contato)
        cy.contains('span.kv-button-label', /^Salvar$/)
          .should('be.visible')
          .closest('button')
          .click({ force: true });
      });

      // Confirma que o modal de contato fechou
      cy.get('@dlgContato').should('not.exist');

      // CORREÇÃO 2: Salva colaborador (modal principal @dlgColab em vez de @dlgContato)
      cy.get('@dlgColab').within(() => {
        cy.contains('span.kv-button-label', /^Salvar$/)
          .should('be.visible')
          .closest('button')
          .click({ force: true });
      });

      // Confirma que o modal do colaborador fechou
      cy.get('@dlgColab').should('not.exist');
    });
  });
});
});