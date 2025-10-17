class ElementsPage {
  // Seletores
  elements = {
    // Text Box
    fullName: '#userName',
    email: '#userEmail',
    currentAddress: '#currentAddress',
    permanentAddress: '#permanentAddress',
    submitButton: '#submit',
    output: '#output',

    // Check Box
    checkBoxToggle: '.rct-icon-expand-close',
    homeCheckbox: '.rct-checkbox',
    checkBoxResult: '#result',

    // Radio Button
    yesRadio: '#yesRadio',
    impressiveRadio: '#impressiveRadio',
    noRadio: '#noRadio',
    radioResult: '.text-success',

    // Web Tables
    addRecordButton: '#addNewRecordButton',
    firstName: '#firstName',
    lastName: '#lastName',
    userEmail: '#userEmail',
    age: '#age',
    salary: '#salary',
    department: '#department',
    submitTableButton: '#submit',
    searchBox: '#searchBox',
    deleteButton: '[title="Delete"]',
    editButton: '[title="Edit"]',

    // Buttons
    doubleClickBtn: '#doubleClickBtn',
    rightClickBtn: '#rightClickBtn',
    clickMeBtn: 'button:contains("Click Me")',
    doubleClickMessage: '#doubleClickMessage',
    rightClickMessage: '#rightClickMessage',
    dynamicClickMessage: '#dynamicClickMessage',

    // Links
    simpleLink: '#simpleLink',
    dynamicLink: '#dynamicLink',

    // Upload and Download
    uploadFile: '#uploadFile',
    uploadedFilePath: '#uploadedFilePath',
    downloadButton: '#downloadButton',
  };

  // Métodos para Text Box
  visit() {
    cy.visit('/');
  }

  goToElements() {
    cy.contains('Elements').click();
  }

  goToTextBox() {
    cy.contains('Text Box').click();
  }

  fillTextBoxForm(data) {
    cy.get(this.elements.fullName).type(data.fullName);
    cy.get(this.elements.email).type(data.email);
    cy.get(this.elements.currentAddress).type(data.currentAddress);
    cy.get(this.elements.permanentAddress).type(data.permanentAddress);
  }

  submitTextBoxForm() {
    cy.get(this.elements.submitButton).click();
  }

  verifyTextBoxOutput(data) {
    cy.get(this.elements.output).should('contain', data.fullName);
    cy.get(this.elements.output).should('contain', data.email);
  }

  // Métodos para Check Box
  goToCheckBox() {
    cy.contains('Check Box').click();
  }

  expandCheckBoxTree() {
    cy.get(this.elements.checkBoxToggle).first().click();
  }

  selectCheckBox() {
    cy.get(this.elements.homeCheckbox).first().click();
  }

  verifyCheckBoxResult() {
    cy.get(this.elements.checkBoxResult).should('be.visible');
  }

  // Métodos para Radio Button
  goToRadioButton() {
    cy.contains('Radio Button').click();
  }

  selectYesRadio() {
    cy.get(this.elements.yesRadio).click({ force: true });
  }

  selectImpressiveRadio() {
    cy.get(this.elements.impressiveRadio).click({ force: true });
  }

  verifyRadioResult(text) {
    cy.get(this.elements.radioResult).should('contain', text);
  }

  // Métodos para Web Tables
  goToWebTables() {
    cy.contains('Web Tables').click();
  }

  addNewRecord(data) {
    cy.get(this.elements.addRecordButton).click();
    cy.get(this.elements.firstName).type(data.firstName);
    cy.get(this.elements.lastName).type(data.lastName);
    cy.get(this.elements.userEmail).type(data.email);
    cy.get(this.elements.age).type(data.age);
    cy.get(this.elements.salary).type(data.salary);
    cy.get(this.elements.department).type(data.department);
    cy.get(this.elements.submitTableButton).click();
  }

  searchRecord(text) {
    cy.get(this.elements.searchBox).type(text);
  }

  deleteFirstRecord() {
    cy.get(this.elements.deleteButton).first().click();
  }

  // Métodos para Buttons
  goToButtons() {
    cy.contains('Buttons').click();
  }

  doubleClick() {
    cy.get(this.elements.doubleClickBtn).dblclick();
  }

  rightClick() {
    cy.get(this.elements.rightClickBtn).rightclick();
  }

  dynamicClick() {
    cy.contains('Click Me').last().click();
  }

  verifyDoubleClickMessage() {
    cy.get(this.elements.doubleClickMessage).should('contain', 'You have done a double click');
  }

  verifyRightClickMessage() {
    cy.get(this.elements.rightClickMessage).should('contain', 'You have done a right click');
  }

  verifyDynamicClickMessage() {
    cy.get(this.elements.dynamicClickMessage).should('contain', 'You have done a dynamic click');
  }

  // Métodos para Upload and Download
  goToUploadDownload() {
    cy.contains('Upload and Download').click();
  }

  uploadFile(fileName) {
    cy.get(this.elements.uploadFile).selectFile(fileName);
  }

  verifyFileUpload(fileName) {
    cy.get(this.elements.uploadedFilePath).should('contain', fileName);
  }

  downloadFile() {
    cy.get(this.elements.downloadButton).click();
  }
}

export default ElementsPage;
