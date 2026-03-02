describe("Admin Login Tests", () => {

    it("Happy path login", () => {
        cy.fixture("users").then(users => {
            cy.adminLogin(users.happy.login, users.happy.password);
            cy.contains("Администратор").should("be.visible");
        });
    });

    it("Sad path login", () => {
        cy.fixture("users").then(users => {
            cy.adminLogin(users.sad.login, users.sad.password);
            cy.contains("Ошибка").should("be.visible");
        });
    });

});