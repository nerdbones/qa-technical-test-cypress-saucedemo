describe("Produtos - SauceDemo", () => {
  beforeEach(() => {
    cy.login();
  });

  it("CT-005 - Deve listar produtos disponíveis após login", () => {
    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("have.text", "Products");
    cy.get(".inventory_item").its("length").should("be.gte", 1);
    cy.get(".inventory_item_name").first().should("be.visible");
    cy.get(".inventory_item_price").first().should("be.visible");
  });

  it("CT-006 - Deve ordenar produtos por menor preço", () => {
    cy.get('[data-test="product-sort-container"]').select("lohi");

    cy.get(".inventory_item_price").then(($prices) => {
      const prices = [...$prices].map((price) => Number(price.innerText.replace("$", "")));
      const sortedPrices = [...prices].sort((a, b) => a - b);

      expect(prices).to.deep.equal(sortedPrices);
    });
  });
});
