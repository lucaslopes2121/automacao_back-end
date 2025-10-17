class FormsPage {
  // Seletores
  elements = {
    firstName: '#firstName',
    lastName: '#lastName',
    userEmail: '#userEmail',
    genderMale: '#gender-radio-1',
    genderFemale: '#gender-radio-2',
    genderOther: '#gender-radio-3',
    mobile: '#userNumber',
    dateOfBirth: '#dateOfBirthInput',
    subjects: '#subjectsInput',
    hobbySports: '#hobbies-checkbox-1',
    hobbyReading: '#hobbies-checkbox-2',
    hobbyMusic: '#hobbies-checkbox-3',
    uploadPicture: '#uploadPicture',
    currentAddress: '#currentAddress',
    state: '#state',
    city: '#city',
    submit: '#submit',
    successModal: '.modal-content',
    closeModal: '#closeLargeModal',
  };

  // Métodos
  visit() {
    cy.visit('/');
  }

  goToForms() {
    cy.contains('Forms').click();
  }

  goToPracticeForm() {
    cy.contains('Practice Form').click();
  }

  fillFirstName(name) {
    cy.get(this.elements.firstName).type(name);
  }

  fillLastName(name) {
    cy.get(this.elements.lastName).type(name);
  }

  fillEmail(email) {
    cy.get(this.elements.userEmail).type(email);
  }

  selectGender(gender) {
    if (gender.toLowerCase() === 'male') {
      cy.get(this.elements.genderMale).check({ force: true });
    } else if (gender.toLowerCase() === 'female') {
      cy.get(this.elements.genderFemale).check({ force: true });
    } else {
      cy.get(this.elements.genderOther).check({ force: true });
    }
  }

  fillMobile(mobile) {
    cy.get(this.elements.mobile).type(mobile);
  }

  fillDateOfBirth(date) {
    cy.get(this.elements.dateOfBirth).clear().type(date).type('{enter}');
  }

  fillSubjects(subjects) {
    subjects.forEach(subject => {
      cy.get(this.elements.subjects).type(subject).type('{enter}');
    });
  }

  selectHobbies(hobbies) {
    hobbies.forEach(hobby => {
      if (hobby.toLowerCase() === 'sports') {
        cy.get(this.elements.hobbySports).check({ force: true });
      } else if (hobby.toLowerCase() === 'reading') {
        cy.get(this.elements.hobbyReading).check({ force: true });
      } else if (hobby.toLowerCase() === 'music') {
        cy.get(this.elements.hobbyMusic).check({ force: true });
      }
    });
  }

  uploadPicture(fileName) {
    cy.get(this.elements.uploadPicture).selectFile(fileName);
  }

  fillCurrentAddress(address) {
    cy.get(this.elements.currentAddress).type(address);
  }

  selectState(state) {
    cy.get(this.elements.state).type(state).type('{enter}');
  }

  selectCity(city) {
    cy.get(this.elements.city).type(city).type('{enter}');
  }

  submitForm() {
    cy.get(this.elements.submit).click({ force: true });
  }

  verifySuccessModal() {
    cy.get(this.elements.successModal).should('be.visible');
  }

  closeModal() {
    cy.get(this.elements.closeModal).click();
  }

  fillCompleteForm(data) {
    this.fillFirstName(data.firstName);
    this.fillLastName(data.lastName);
    this.fillEmail(data.email);
    this.selectGender(data.gender);
    this.fillMobile(data.mobile);
    this.fillCurrentAddress(data.currentAddress);
  }
}

export default FormsPage;
