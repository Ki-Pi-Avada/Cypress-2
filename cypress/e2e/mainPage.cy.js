describe("Main Page Tests", () => {

    beforeEach(() => {
        cy.visit("/client/index.php");
    });

    it("Should display 7 days", () => {
        cy.fixture("selectors").then(selectors => {
            cy.get(selectors.main.days)
                .should("have.length", 7);
        });
    });

    it("Should display movies", () => {
        cy.fixture("selectors").then(selectors => {
            cy.get(selectors.main.movie)
                .should("be.visible");
        });
    });

});