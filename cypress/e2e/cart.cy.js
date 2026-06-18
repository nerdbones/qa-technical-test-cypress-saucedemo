describe("Carrinho - SauceDemo", () => {
  beforeEach(() => {
    cy.login();
  });

  it("CT-007 - Deve adicionar produto ao carrinho", () => {
    cy.addProductToCart("sauce-labs-backpack");

    cy.get(".shopping_cart_badge").should("have.text", "1");

    cy.goToCart();

    cy.get(".cart_item").should("have.length", 1);
    cy.get(".inventory_item_name").should("have.text", "Sauce Labs Backpack");
  });

  it("CT-008 - Deve remover produto do carrinho", () => {
    cy.addProductToCart("sauce-labs-backpack");
    cy.goToCart();

    cy.removeProductFromCart("sauce-labs-backpack");

    cy.get(".cart_item").should("not.exist");
    cy.get(".shopping_cart_badge").should("not.exist");
  });
});
