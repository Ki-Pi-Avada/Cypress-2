describe("Booking Test", () => {

    it("Should book available seats", () => {

        cy.visit("/client/index.php");

        cy.fixture("selectors").then(selectors => {

            // выбираем день
            cy.get(selectors.main.days).eq(3).click();

            // выбираем первый сеанс первого фильма
            cy.get(selectors.main.session).first().click();

            // выбираем места из fixtures
            cy.fixture("seats").then(seats => {

                seats.forEach(seat => {
                    cy.get(selectors.booking.seatAvailable)
                        .eq(seat.index)
                        .click();
                });

            });

            // подтверждаем
            cy.get(selectors.booking.submit).click();

            cy.get(selectors.booking.confirmation)
                .should("be.visible");

        });

    });

});