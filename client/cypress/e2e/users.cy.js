describe("Application React + Express + MySQL", () => {
  it("Visite la page principale", () => {
    cy.visit("http://localhost:5173");
    cy.contains("Application React + Express + MySQL");
  });

  it("Ajoute un utilisateur et le voit dans la liste", () => {
    cy.visit("http://localhost:5173");
    cy.get('input[placeholder="Nom"]').type("Cypress Test");
    cy.get('input[placeholder="Email"]').type("cypress@test.com");
    cy.get("button[type=submit]").click();

    // Vérifie que l’utilisateur apparait
    cy.contains("Cypress Test — cypress@test.com");
  });
});
