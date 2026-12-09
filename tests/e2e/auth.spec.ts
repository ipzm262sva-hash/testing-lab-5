import { test, expect } from "../fixtures/test.fixture";
import { authDataProvider } from "../providers/auth.data";

for (const dataset of authDataProvider) {
  test(`authentication - ${dataset.name}`, { tag: ["@smoke", "@regression"] }, async ({ loginPage, page }) => {
    await loginPage.goto();

    await loginPage.login(dataset.credentials.email, dataset.credentials.password);

    if (dataset.name === "valid") {
      await expect(page).not.toHaveURL(/login/);
    } else {
      await expect(page).toHaveURL(/login/);
    }
  });
}
