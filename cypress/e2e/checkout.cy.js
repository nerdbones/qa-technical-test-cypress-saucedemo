describe("Checkout - SauceDemo", () => {
  beforeEach(() => {
    cy.login();
    cy.addProductToCart("sauce-labs-backpack");
    cy.goToCart();
    cy.startCheckout();
  });

  it("CT-009 - Deve concluir checkout com sucesso", () => {
    cy.fixture("checkout").then(({ validCustomer }) => {
      cy.fillCheckoutInformation(validCustomer);
    });

    cy.get('[data-test="continue"]').click();

    cy.url().should("include", "/checkout-step-two.html");
    cy.get(".inventory_item_name").should("have.text", "Sauce Labs Backpack");
    cy.get(".summary_total_label").should("be.visible");

    cy.get('[data-test="finish"]').click();

    cy.url().should("include", "/checkout-complete.html");
    cy.get(".complete-header").should("have.text", "Thank you for your order!");
  });

  it("CT-010 - Deve validar obrigatoriedade do primeiro nome no checkout", () => {
    cy.fixture("checkout").then(({ validCustomer }) => {
      cy.fillCheckoutInformation({
        firstName: "",
        lastName: validCustomer.lastName,
        postalCode: validCustomer.postalCode,
      });
    });

    cy.get('[data-test="continue"]').click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "First Name is required");
  });
});
