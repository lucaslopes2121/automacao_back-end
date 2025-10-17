describe('DemoQA - Smoke Tests', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Deve carregar a página principal do DemoQA', () => {
    cy.url().should('include', 'demoqa.com');
    cy.get('.home-banner').should('be.visible');
  });

  it('Deve verificar que todas as categorias principais estão visíveis', () => {
    const categories = [
      'Elements',
      'Forms',
      'Alerts, Frame & Windows',
      'Widgets',
      'Interactions',
      'Book Store Application'
    ];

    categories.forEach(category => {
      cy.contains(category).should('be.visible');
    });
  });

  it('Deve navegar para a seção Elements', () => {
    cy.contains('Elements').click();
    cy.url().should('include', '/elements');
  });

  it('Deve navegar para a seção Forms', () => {
    cy.contains('Forms').click();
    cy.url().should('include', '/forms');
  });

  it('Deve verificar responsividade do menu lateral', () => {
    cy.contains('Elements').click();
    cy.get('.left-pannel').should('be.visible');
    cy.contains('Text Box').should('be.visible');
  });

  it('Deve verificar que o footer está presente', () => {
    cy.scrollTo('bottom');
    cy.get('footer').should('be.visible');
  });
});
