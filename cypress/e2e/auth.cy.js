beforeEach(() => {
    cy.visit('/');
});

describe('Authorization tests', () => {

  it('should open the main page', () => {
    cy.contains('Books list');
  });

  it('Should successfully login', () => {
    cy.login('test@test.com', 'test');
    cy.contains('Добро пожаловать test@test.com').should('be.visible');
  });

  it('Should auth with empty login', () => {
    cy.login('', 'test');
    cy.get('#mail').then($el => $el[0].checkValidity()).should('be.false');
  });

  it('Should auth with empty pass', () => {
    cy.login('test@test.com', '');
    cy.get('#pass').then($el => $el[0].checkValidity()).should('be.false');
  });
});

describe('Favorite books tests', () => {

  beforeEach(() => {
    cy.login('test@test.com', 'test');
  });

  it('Should add a book to list', () => {
    cy.addBook('тест1', 'роман', 'тест1');
  });

  it('Should add book to favorites', () => {
    cy.contains('.mt-3', 'Идиот').find('.btn-success').click();
  });

  it('Should be in favorites', () => {
    cy.contains('.mt-3', 'Идиот').find('.btn-secondary').should('be.visible');
  });

  it('Should be removed from favorites', () => {
    cy.contains('Favorites').click();
    cy.contains('.mt-3', 'Идиот').find('.btn-secondary').click();
  });
});