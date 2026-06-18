describe("Login - SauceDemo", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("CT-001 - Deve realizar login com usuário válido", () => {
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="password"]').type("secret_sauce", { log: false });
    cy.get('[data-test="login-button"]').click();

    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("have.text", "Products");
  });

  it("CT-002 - Deve exibir erro ao tentar login com usuário bloqueado", () => {
    cy.get('[data-test="username"]').type("locked_out_user");
    cy.get('[data-test="password"]').type("secret_sauce", { log: false });
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Sorry, this user has been locked out");
  });

  it("CT-003 - Deve exibir erro ao tentar login sem informar usuário", () => {
    cy.get('[data-test="password"]').type("secret_sauce", { log: false });
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Username is required");
  });

  it("CT-004 - Deve exibir erro ao tentar login sem informar senha", () => {
    cy.get('[data-test="username"]').type("standard_user");
    cy.get('[data-test="login-button"]').click();

    cy.get('[data-test="error"]')
      .should("be.visible")
      .and("contain.text", "Password is required");
  });
});
