describe("TeamSync demo page", () => {
  beforeEach(() => {
    cy.visit("https://www.getstark.co/demos/teamsync/");
    cy.contains("a", "Try TeamSync").should("be.visible");
  });

  // The TeamSync demo page has known accessibility issues, so these tests set limits that
  // catch regressions. For your own site, lower the limits as you fix issues, aiming for 0.

  it("keeps the whole page within its accessibility limits", () => {
    cy.starkScan({ wcagVersion: "2.2", conformanceLevel: "AA" }).then(
      (results) => {
        expect(results.failed, "failed checks").to.be.lessThan(30);

        // The Stark Score: the percentage of scanned elements with no violations.
        expect(results.score, "Stark Score").to.be.greaterThan(70);

        // Results are also grouped by WCAG guideline. 1.1 is "Text Alternatives".
        expect(
          results.resultsByCriteria["1.1"]?.failed ?? 0,
          "failed text alternative checks",
        ).to.be.lessThan(2);
      },
    );
  });

  it("keeps the hero section within its accessibility limits", () => {
    cy.starkScan({
      elementSelector: "#Hero",
      // "surface" (the default) scans only the element, "shallow" adds its direct
      // children, and "deep" scans everything inside it.
      scanDepth: "deep",
    }).then((results) => {
      expect(results.failed, "failed checks").to.be.lessThan(5);
    });
  });

  it("keeps high severity accessible name issues within limits", () => {
    cy.starkScan({
      severity: ["high"],
      category: ["Accessible Names"],
    }).then((results) => {
      expect(results.failed, "failed checks").to.be.lessThan(2);
    });
  });

  it("sends results to Stark", function () {
    cy.env(["starkProjectToken"]).then(({ starkProjectToken }) => {
      // Skipped unless STARK_PROJECT_TOKEN is set.
      if (!starkProjectToken) {
        this.skip();
      }

      // Each scan you send needs a name that is unique within your Stark project. The
      // page's URL is sent along with the results.
      cy.starkScan({
        sendResults: "errorOnFailure",
        name: "TeamSync home page (Cypress)",
        token: starkProjectToken,
      });
    });
  });
});
