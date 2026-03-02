Cypress.Commands.add("adminLogin", (email, password) => {
    cy.visit("/admin");

    cy.fixture("selectors").then((selectors) => {
        cy.get(selectors.login.loginInput).type(email);
        cy.get(selectors.login.passwordInput).type(password);
        cy.get(selectors.login.submit).click();
    });
});