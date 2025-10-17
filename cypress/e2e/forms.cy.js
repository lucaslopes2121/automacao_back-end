import FormsPage from '../pages/FormsPage';

describe('DemoQA - Forms Tests', () => {
  const formsPage = new FormsPage();
  let testData;

  before(() => {
    cy.fixture('testData').then((data) => {
      testData = data;
    });
  });

  beforeEach(() => {
    formsPage.visit();
    formsPage.goToForms();
    formsPage.goToPracticeForm();
  });

  it('Deve preencher formulário completo com sucesso', () => {
    formsPage.fillCompleteForm(testData.registrationForm);
    formsPage.submitForm();
    formsPage.verifySuccessModal();
  });

  it('Deve validar campos obrigatórios do formulário', () => {
    cy.get(formsPage.elements.firstName).should('be.visible');
    cy.get(formsPage.elements.lastName).should('be.visible');
    cy.get(formsPage.elements.mobile).should('be.visible');
  });

  it('Deve preencher apenas campos obrigatórios', () => {
    formsPage.fillFirstName(testData.registrationForm.firstName);
    formsPage.fillLastName(testData.registrationForm.lastName);
    formsPage.selectGender(testData.registrationForm.gender);
    formsPage.fillMobile(testData.registrationForm.mobile);
    formsPage.submitForm();
    formsPage.verifySuccessModal();
  });

  it('Deve selecionar diferentes gêneros', () => {
    formsPage.fillFirstName('Test');
    formsPage.fillLastName('User');
    formsPage.selectGender('Male');
    formsPage.fillMobile('1234567890');
    cy.get(formsPage.elements.genderMale).should('be.checked');
  });

  it('Deve preencher email válido', () => {
    formsPage.fillEmail(testData.registrationForm.email);
    cy.get(formsPage.elements.userEmail).should('have.value', testData.registrationForm.email);
  });

  it('Deve preencher endereço atual', () => {
    formsPage.fillCurrentAddress(testData.registrationForm.currentAddress);
    cy.get(formsPage.elements.currentAddress).should('have.value', testData.registrationForm.currentAddress);
  });
});
