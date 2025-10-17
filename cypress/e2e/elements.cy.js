import ElementsPage from '../pages/ElementsPage';

describe('DemoQA - Elements Tests', () => {
  const elementsPage = new ElementsPage();
  let testData;

  before(() => {
    cy.fixture('testData').then((data) => {
      testData = data;
    });
  });

  beforeEach(() => {
    elementsPage.visit();
    elementsPage.goToElements();
  });

  describe('Text Box', () => {
    it('Deve preencher e submeter o formulário de text box com sucesso', () => {
      elementsPage.goToTextBox();
      elementsPage.fillTextBoxForm(testData.textBox);
      elementsPage.submitTextBoxForm();
      elementsPage.verifyTextBoxOutput(testData.textBox);
    });

    it('Deve validar campos obrigatórios do text box', () => {
      elementsPage.goToTextBox();
      cy.get(elementsPage.elements.fullName).should('be.visible');
      cy.get(elementsPage.elements.email).should('be.visible');
      cy.get(elementsPage.elements.submitButton).should('be.visible');
    });
  });

  describe('Check Box', () => {
    it('Deve expandir e selecionar checkbox', () => {
      elementsPage.goToCheckBox();
      elementsPage.expandCheckBoxTree();
      elementsPage.selectCheckBox();
      elementsPage.verifyCheckBoxResult();
    });

    it('Deve verificar se checkbox está visível', () => {
      elementsPage.goToCheckBox();
      cy.get(elementsPage.elements.homeCheckbox).should('be.visible');
    });
  });

  describe('Radio Button', () => {
    it('Deve selecionar radio button Yes', () => {
      elementsPage.goToRadioButton();
      elementsPage.selectYesRadio();
      elementsPage.verifyRadioResult('Yes');
    });

    it('Deve selecionar radio button Impressive', () => {
      elementsPage.goToRadioButton();
      elementsPage.selectImpressiveRadio();
      elementsPage.verifyRadioResult('Impressive');
    });

    it('Deve verificar que radio button No está desabilitado', () => {
      elementsPage.goToRadioButton();
      cy.get(elementsPage.elements.noRadio).should('be.disabled');
    });
  });

  describe('Web Tables', () => {
    it('Deve adicionar novo registro na tabela', () => {
      elementsPage.goToWebTables();
      elementsPage.addNewRecord(testData.user);
      elementsPage.searchRecord(testData.user.firstName);
      cy.contains(testData.user.firstName).should('be.visible');
    });

    it('Deve buscar registro existente na tabela', () => {
      elementsPage.goToWebTables();
      elementsPage.searchRecord('Cierra');
      cy.contains('Cierra').should('be.visible');
    });

    it('Deve deletar registro da tabela', () => {
      elementsPage.goToWebTables();
      elementsPage.searchRecord('Cierra');
      elementsPage.deleteFirstRecord();
      cy.contains('Cierra').should('not.exist');
    });
  });

  describe('Buttons', () => {
    it('Deve executar double click no botão', () => {
      elementsPage.goToButtons();
      elementsPage.doubleClick();
      elementsPage.verifyDoubleClickMessage();
    });

    it('Deve executar right click no botão', () => {
      elementsPage.goToButtons();
      elementsPage.rightClick();
      elementsPage.verifyRightClickMessage();
    });

    it('Deve executar click dinâmico no botão', () => {
      elementsPage.goToButtons();
      elementsPage.dynamicClick();
      elementsPage.verifyDynamicClickMessage();
    });

    it('Deve executar todos os tipos de click', () => {
      elementsPage.goToButtons();
      elementsPage.doubleClick();
      elementsPage.rightClick();
      elementsPage.dynamicClick();
      elementsPage.verifyDoubleClickMessage();
      elementsPage.verifyRightClickMessage();
      elementsPage.verifyDynamicClickMessage();
    });
  });
});
