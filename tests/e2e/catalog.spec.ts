import { test, expect } from "../fixtures/test.fixture";
import { catalogData } from "../providers/catalog.data";

test("product search", { tag: ["@regression"] }, async ({ page, catalogPage }) => {
  await catalogPage.goto();
  await catalogPage.searchProduct(catalogData.search.query);

  await expect(page).toHaveURL(catalogData.search.expectedUrl);

  const productCard = await catalogPage.getProductCard(catalogData.search.expectedProduct);

  await expect(productCard).toBeVisible();
});
