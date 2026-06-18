Cypress.Commands.add("login", (username = "standard_user", password = "secret_sauce") => {
  cy.visit("/");

  if (username) {
    cy.get('[data-test="username"]').clear().type(username);
  }

  if (password) {
    cy.get('[data-test="password"]').clear().type(password, { log: false });
  }

  cy.get('[data-test="login-button"]').click();
});

Cypress.Commands.add("addProductToCart", (productId) => {
  cy.get(`[data-test="add-to-cart-${productId}"]`).click();
});

Cypress.Commands.add("removeProductFromCart", (productId) => {
  cy.get(`[data-test="remove-${productId}"]`).click();
});

Cypress.Commands.add("goToCart", () => {
  cy.get(".shopping_cart_link").click();
});

Cypress.Commands.add("startCheckout", () => {
  cy.get('[data-test="checkout"]').click();
});

Cypress.Commands.add("fillCheckoutInformation", ({ firstName, lastName, postalCode }) => {
  if (firstName) {
    cy.get("#first-name").clear().type(firstName);
  }

  if (lastName) {
    cy.get("#last-name").clear().type(lastName);
  }

  if (postalCode) {
    cy.get("#postal-code").clear().type(postalCode);
  }
});
