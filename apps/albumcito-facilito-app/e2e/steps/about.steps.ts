import { expect } from "@playwright/test";
import { createBdd } from "playwright-bdd";

const { When, Then } = createBdd();

Then("veo el botón {string}", async ({ page }, name: string) => {
  await expect(page.getByRole("button", { name })).toBeVisible();
});

When("pulso el botón {string}", async ({ page }, name: string) => {
  await page.getByRole("button", { name }).click();
});

// Usa la API real del E2E (catálogo sembrado): la estampa es aleatoria, así que se valida la forma.
Then("veo una estampa con número, nombre y enlace a su álbum", async ({ page }) => {
  const live = page.locator("[aria-live=polite]");
  await expect(live.getByText(/^#\d+\s+\S+/)).toBeVisible();
  await expect(live.getByRole("link")).toHaveAttribute("href", /^\/albums\/[\w-]+$/);
});
